##########################################################################
# c7_helpers.R -- base-R helpers for the Chapter 7 (blocking and confounding in 2^k) solutions.
# Use together with ch6_helpers.R, c14_helpers.R and c8_helpers.R:
#   source("ch6_helpers.R"); source("c14_helpers.R"); source("c8_helpers.R"); source("c7_helpers.R")
##########################################################################

# ---- read a Chapter 6 data set stored in standard order (factors coded -1/+1) ----
getData <- function(file) read.csv(file, check.names = FALSE)

# ---- treatment-combination labels: (1), a, b, ab, ... ----
tcLabel <- function(D, fac) apply(D[fac], 1, function(r) { h <- fac[r == 1]; if (length(h) == 0) "(1)" else tolower(paste(h, collapse = "")) })

# ---- the linear function L = x_i + x_j + ... (mod 2) of a generator word; x = 1 for a high level ----
Lmod2 <- function(D, word) rowSums(sapply(strsplit(word, "")[[1]], function(f) as.numeric(D[[f]] == 1))) %% 2

# ---- assign blocks from one or more confounded generator words; Block 1 is the principal block (all L = 0) ----
blockOf <- function(D, gens, prefix = "Block ") {
  Ls <- sapply(gens, function(g) Lmod2(D, g)); if (!is.matrix(Ls)) Ls <- matrix(Ls, ncol = length(gens))
  id <- apply(Ls, 1, paste, collapse = ""); lv <- sort(unique(id))
  factor(paste0(prefix, match(id, lv)), levels = paste0(prefix, seq_along(lv)))
}

# ---- what is confounded with blocks: all generalized interactions of the generators ----
confounded <- function(gens) defRel(gens)

# ---- the treatment combinations (experimental units) that fall in each block ----
blockContents <- function(D, fac, blk, rep = NULL) {
  tc <- tcLabel(D, fac); blk <- droplevels(factor(blk))
  key <- if (is.null(rep)) as.character(blk) else paste0("Replicate ", rep, ", ", blk)
  ub <- unique(key[if (is.null(rep)) order(as.integer(blk)) else order(rep, as.integer(blk))])
  data.frame(Block = ub, Runs = as.integer(table(key)[ub]),
    Treatments = sapply(ub, function(b) paste(tc[key == b], collapse = ", ")), row.names = NULL)
}

# ---- effect estimates of a +-1 design with block terms in the model (effect = 2 x coefficient) ----
effBlocked <- function(fit) { cf <- coef(fit); cf <- cf[grepl("^[A-Z](:[A-Z])*$", names(cf)) & !is.na(cf)]; setNames(2 * cf, gsub(":", "", names(cf))) }

# ---- ANOVA with blocks first (replicates, blocks within replicates), then the factorial effects.
#      A confounded effect is aliased with the blocks and is dropped automatically by lm(). ----
blockedAnova <- function(dat, fac, rep = NULL, blk = "Blk", y = "y") {
  d <- dat; for (f in fac) d[[f]] <- as.numeric(as.character(d[[f]]))
  rhs <- paste(c(if (!is.null(rep)) rep, blk, paste(fac, collapse = "*")), collapse = " + ")
  fit <- lm(as.formula(paste(y, "~", rhs)), data = d); a <- anova(fit)
  list(fit = fit, anova = a)
}

# ---- block sum of squares of a two-block design: (n1 n2 / N) (ybar1 - ybar2)^2 ----
ssBlocks2 <- function(y, blk) { g <- split(y, blk); n <- sapply(g, length); m <- sapply(g, mean); unname(prod(n) / sum(n) * diff(m)^2) }

# ---- sum of squares of any effect (word) in a +-1 design ----
ssEff <- function(D, y, word) (sum(colProd(D, word) * y))^2 / length(y)

# ---- effects table of an unreplicated blocked design: effects not confounded with blocks ----
effsNot <- function(D, y, fac, gens) {
  all <- unlist(lapply(seq_along(fac), function(r) apply(combn(fac, r), 2, paste, collapse = "")))
  bad <- confounded(gens); keep <- setdiff(all, bad)
  e <- effVec(D, y, keep); e
}

# ---- add interaction columns (products of coded columns) to a data frame ----
addTerms <- function(D, words) { for (w in words) if (nchar(w) > 1) D[[w]] <- colProd(D, w); D }
# ---- a linear model y ~ Block + active effects, returned with its ANOVA ----
blockModel <- function(D, active, blk = "Block") { D <- addTerms(D, active)
  lm(as.formula(paste("y ~", paste(c(blk, active), collapse = " + "))), data = D) }

# ---- blocks when a different effect is confounded in each replicate: plan = list("1" = "ABC", "2" = "AC") ----
blockByRep <- function(D, plan, rep = "Rep") {
  out <- character(nrow(D))
  for (r in names(plan)) { i <- D[[rep]] == as.numeric(r); out[i] <- paste0("Rep ", r, " / ", as.character(blockOf(D[i, ], plan[[r]]))) }
  factor(out)
}
# ---- fraction of the replicates in which each effect is NOT confounded (relative information) ----
relInfo <- function(effs, plan) data.frame(Effect = effs, Replicates = sapply(effs, function(e) sum(!sapply(plan, function(g) e %in% confounded(g)))),
  RelInfo = sapply(effs, function(e) round(mean(!sapply(plan, function(g) e %in% confounded(g))), 3)), row.names = NULL)
