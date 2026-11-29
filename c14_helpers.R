##########################################################################
# c14_helpers.R  --  extra base-R helpers for the Chapter 14 split-plot
# solutions.  Use together with ch6_helpers.R:
#   source("ch6_helpers.R"); source("c14_helpers.R")
##########################################################################

# ---- table of a multistratum aov in Montgomery's layout: Source, df, SS, MS, denominator, F, p ----
sepTable <- function(fit, digits = 4) {
  st <- summary(fit); out <- NULL
  for (s in names(st)) {
    tb <- st[[s]][[1]]; rn <- trimws(rownames(tb)); sn <- gsub(":", "×", sub("^Error: ", "", s))
    res <- which(rn == "Residuals")
    for (i in seq_len(nrow(tb))) {
      if (rn[i] == "Residuals") { nm <- if (s == "Error: Within") "Within error" else paste0("Error ", sn); den <- "-"; Fv <- NA; pv <- NA }
      else { nm <- gsub(":", "×", rn[i]); den <- if (length(res)) (if (s == "Error: Within") "Within error" else paste0("Error ", sn)) else "-"; Fv <- tb[i, "F value"]; pv <- tb[i, "Pr(>F)"] }
      out <- rbind(out, data.frame(Source = nm, df = tb[i, "Df"], SS = tb[i, "Sum Sq"], MS = tb[i, "Mean Sq"], Denominator = den, F = Fv, p = pv, stringsAsFactors = FALSE))
    }
  }
  # stratum with no treatment term: its residual is the block effect itself
  rownames(out) <- NULL
  tot <- data.frame(Source = "Total", df = sum(out$df), SS = sum(out$SS), MS = NA, Denominator = "-", F = NA, p = NA)
  out <- rbind(out, tot)
  fmt <- function(x, d) ifelse(is.na(x), "", format(round(x, d), nsmall = d))
  data.frame(Source = out$Source, df = out$df, SS = fmt(out$SS, 3), MS = fmt(out$MS, 3), Denominator = out$Denominator,
             F = fmt(out$F, 3), p = ifelse(is.na(out$p), "", ifelse(out$p < 1e-4, formatC(out$p, format = "e", digits = 2), format(round(out$p, 4), nsmall = 4))))
}

# ---- one stratum of a multistratum aov as a data frame with trimmed row names ----
strat <- function(fit, name) { tb <- as.data.frame(summary(fit)[[paste0("Error: ", name)]][[1]]); rownames(tb) <- trimws(rownames(tb)); tb }

# ---- Tukey HSD for marginal means with a stated error mean square and df (R's ptukey / qtukey) ----
tukeyMS <- function(means, n, mse, df, conf = 0.95) {
  k <- length(means); nm <- names(means); out <- NULL
  for (i in 1:(k - 1)) for (j in (i + 1):k) {
    d <- means[j] - means[i]; se <- sqrt(mse / n)       # n = observations behind each mean
    q <- qtukey(conf, k, df)
    out <- rbind(out, data.frame(diff = d, lwr.ci = d - q * se, upr.ci = d + q * se,
                                 pval = ptukey(abs(d) / se, k, df, lower.tail = FALSE), row.names = paste(nm[j], nm[i], sep = "-")))
  }
  out$sig <- ifelse(out$pval < .001, "***", ifelse(out$pval < .01, "** ", ifelse(out$pval < .05, "*  ", ifelse(out$pval < .1, ".  ", "   "))))
  out$pval <- ifelse(out$pval < 1e-4, "<1e-04", format(round(out$pval, 4), nsmall = 4))
  cat("  Tukey HSD with MSE =", format(round(mse, 4)), "on", df, "df;", n, "observations per mean\n")
  print(data.frame(diff = round(out$diff, 4), lwr.ci = round(out$lwr.ci, 4), upr.ci = round(out$upr.ci, 4), pval = out$pval, sig = out$sig, row.names = rownames(out)))
  invisible(out)
}

# ---- Satterthwaite F test with a synthetic denominator  MS1 + MS2 - MS3 ----
satterF <- function(msnum, dfnum, ms, df, sign = c(1, 1, -1)) {
  d <- sum(sign * ms); dfe <- d^2 / sum((sign * ms)^2 / df)
  Fv <- msnum / d; p <- pf(Fv, dfnum, dfe, lower.tail = FALSE)
  c(denomMS = d, dfDenom = dfe, F = Fv, p = p)
}

# ---- half-normal plot of absolute contrasts with labels ----
halfNormal <- function(eff, main = "Half-normal plot of absolute effects", ...) {
  ae <- sort(abs(eff)); m <- length(ae); q <- qnorm(0.5 + 0.5 * (seq_len(m) - 0.5) / m)
  plot(q, ae, xlab = "Half-normal quantile", ylab = "Absolute effect", main = main, pch = 19, col = "steelblue", ...)
  big <- tail(seq_len(m), min(5, m)); text(q[big], ae[big], labels = names(ae)[big], pos = 2, cex = .85)
  abline(0, median(ae) / qnorm(0.75), lty = 2, col = "grey50")
}

# ---- effects of a +/-1 coded saturated design from lm: effect = 2 * coefficient ----
effectsOf <- function(dat, formula) {
  m <- lm(formula, data = dat); cf <- coef(m)[-1]; 2 * cf[!is.na(cf)]
}

# ---- randomization draw of Example 14.4 / Problem 14.25 ----
