##########################################################################
# c8_helpers.R -- base-R helpers for the Chapter 8 fractional factorial solutions.
# Use together with ch6_helpers.R and c14_helpers.R.
##########################################################################

# ---- "+ - - +" style strings to +-1 numbers ----
sg <- function(s) { s <- strsplit(trimws(s), "\\s+")[[1]]; ifelse(s %in% c("+", "1"), 1, -1) }

# ---- word algebra: multiply two effect words (letters that appear once) ----
wmul <- function(a, b) {
  x <- strsplit(a, "")[[1]]; y <- strsplit(b, "")[[1]]
  z <- sort(c(setdiff(x, y), setdiff(y, x))); if (length(z) == 0) "I" else paste(z, collapse = "")
}
# ---- complete defining relation (all products of the generator words) ----
defRel <- function(gens) {
  words <- character(0)
  for (r in seq_along(gens)) for (cmb in combn(gens, r, simplify = FALSE)) words <- c(words, Reduce(wmul, cmb))
  words <- unique(words); words[order(nchar(words), words)]
}
resolutionOf <- function(words) min(nchar(words))
# ---- aliases of one effect: effect x each word of the defining relation ----
aliasOf <- function(eff, words) { a <- sapply(words, function(w) wmul(eff, w)); a[order(nchar(a), a)] }
# ---- table of aliases for a set of effects (higher-order aliases may be cut with maxlen) ----
aliasTable <- function(effs, words, maxlen = 99) {
  data.frame(Effect = effs, Aliases = sapply(effs, function(e) { a <- aliasOf(e, words); a <- a[nchar(a) <= maxlen]; paste(a, collapse = " + ") }), row.names = NULL)
}
# all main effects and two-factor interactions of letters
mainTwo <- function(letters_) c(letters_, apply(combn(letters_, 2), 2, paste, collapse = ""))
# alias chains of the main effects and the two-factor interactions (each chain listed once)
aliasChains <- function(fac, words, maxorder = 2) {
  all <- unlist(lapply(1:maxorder, function(r) apply(combn(fac, r), 2, paste, collapse = "")))
  seen <- character(0); out <- character(0)
  for (e in all) {
    if (e %in% seen) next
    ch <- unique(c(e, aliasOf(e, words))); ch <- ch[ch != "I"]
    ch <- ch[order(nchar(ch), ch)]; ch <- ch[nchar(ch) <= maxorder + 1 | TRUE]
    seen <- c(seen, ch); out <- c(out, paste(ch[nchar(ch) <= 3 | ch %in% e], collapse = " = "))
  }
  out
}

# ---- build one column of the design matrix from a generator word, e.g. gen(d, "ABC") ----
colProd <- function(D, word) Reduce(`*`, D[strsplit(word, "")[[1]]])

# ---- contrast / effect estimate for a word in a +-1 design ----
effOf <- function(D, y, word) { x <- if (word == "I") rep(1, length(y)) else colProd(D, word); sum(x * y) / (length(y) / 2) }
# ---- effects for a list of words (orthogonal columns), named ----
effVec <- function(D, y, words) setNames(sapply(words, function(w) effOf(D, y, w)), words)

# ---- normal probability plot of effects with labels ----
normEff <- function(eff, main = "Normal probability plot of effects", lab = NULL, nlab = 6) {
  o <- order(eff); e <- eff[o]; n <- length(e); q <- qnorm((seq_len(n) - 0.5) / n)
  plot(e, q, pch = 19, col = "steelblue", xlab = "Effect estimate", ylab = "Normal quantile", main = main)
  yy <- q[abs(seq_along(q)) > 0]; ok <- seq_len(n) > n * .15 & seq_len(n) < n * .85
  if (sum(ok) >= 2) abline(lm(q[ok] ~ e[ok]), lty = 2, col = "grey50")
  big <- order(abs(e), decreasing = TRUE)[seq_len(min(nlab, n))]
  text(e[big], q[big], labels = names(e)[big], pos = ifelse(e[big] > 0, 2, 4), cex = .85)
  invisible(NULL)
}

# ---- residual panel: normal plot and residuals vs fitted ----
resPlots <- function(m, main = "") {
  op <- par(mfrow = c(1, 2), mar = c(4.2, 4.2, 3, 1)); on.exit(par(op))
  r <- resid(m); qqnorm(r, main = paste("Normal plot of residuals", main), pch = 19, col = "steelblue"); qqline(r, col = "grey50")
  plot(fitted(m), r, pch = 19, col = "steelblue", xlab = "Fitted value", ylab = "Residual", main = paste("Residuals vs fitted", main)); abline(h = 0, lty = 2)
}

# ---- named-term ANOVA table for a coded 2^(k-p) fit (SS = N * (effect/2)^2 ) ----
ssTable <- function(D, y, words, error = NULL) {
  N <- length(y); e <- effVec(D, y, words)
  data.frame(Term = words, Effect = round(e, 4), SS = round(N * (e / 2)^2, 4), row.names = NULL)
}
# ---- curvature test with centre points ----
curvTest <- function(yf, yc, mse = NULL, dfe = NULL) {
  nf <- length(yf); nc <- length(yc); ss <- nf * nc * (mean(yf) - mean(yc))^2 / (nf + nc)
  out <- c(nF = nf, nC = nc, meanF = mean(yf), meanC = mean(yc), SS_curv = ss)
  if (!is.null(mse)) { Fv <- ss / mse; out <- c(out, F = Fv, p = pf(Fv, 1, dfe, lower.tail = FALSE)) }
  out
}
# ---- Lenth PSE and margin of error for a vector of effects (uses lenth() of ch6_helpers) ----
lenthQuick <- function(eff) { l <- lenth(eff); print(l); invisible(l) }

# ---- which signed product of the base columns equals the column v?  returns e.g. "-ABC" ----
findGen <- function(v, D, maxlen = ncol(D)) {
  base <- colnames(D)
  for (r in 1:maxlen) for (w in apply(combn(base, r), 2, paste, collapse = "")) {
    p <- colProd(D, w)
    if (all(p == v)) return(w); if (all(-p == v)) return(paste0("-", w)) }
  NA
}
# ---- treatment combination label (letters at the high level) to a +-1 row ----
tcRow <- function(lab, fac) { hi <- strsplit(toupper(lab), "")[[1]]; setNames(ifelse(fac %in% hi, 1, -1), fac) }

# ---- groups of main effects / two-factor interactions that share the same contrast (alias chains up to order 2) ----
contrastGroups <- function(D, fac) {
  allw <- c(fac, apply(combn(fac, 2), 2, paste, collapse = ""))
  cols <- sapply(allw, function(w) colProd(D, w)); cols <- as.matrix(cols)
  key <- apply(cols, 2, function(v) { if (v[1] < 0) v <- -v; paste(v, collapse = "") })
  grp <- split(allw, factor(key, levels = unique(key)))
  names(grp) <- NULL; grp
}
# ---- effect estimate of each group (sign taken from the first member) with the label "A = BC = ..." ----
groupEffects <- function(D, y, grp) {
  lab <- sapply(grp, function(g) paste(g, collapse = " = "))
  est <- sapply(grp, function(g) effOf(D, y, g[1]))
  setNames(est, sapply(grp, function(g) g[1]))
}
groupTable <- function(grp) data.frame(Name = sapply(grp, `[`, 1), Chain = sapply(grp, paste, collapse = " = "))
