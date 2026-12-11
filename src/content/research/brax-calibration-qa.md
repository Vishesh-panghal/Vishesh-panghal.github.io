---
title: "BRAX-Calibration-QA: A Reproducible Framework for Calibration Quality Assurance in Chest Radiograph AI"
shortTitle: "BRAX-Calibration-QA"
summary: "Python research software framework for investigating probability calibration, class imbalance, distribution shift, and operational reliability in chest radiograph AI."
area: "Healthcare AI"
kind: "research-software"
status: "software-released"
statusLabel: "Research software released"
visibility: "public"
released: "2026-12-09"
lastUpdated: "2026-12-09"
version: "1.0.0"
license: "MIT License"
languages:
  - "Python"
  - "Shell"
featured: true
order: 1
links:
  doi: "https://doi.org/10.5281/zenodo.24997420"
  conceptDoi: "https://doi.org/10.5281/zenodo.24997419"
  orcid: "https://orcid.org/0009-0004-9355-2011"
relatedDatasets:
  - name: "BRAX v1.1.0"
    doi: "10.13026/grwk-yh18"
    accessNote: "Available separately via PhysioNet subject to credentialing and Data Use Agreements."
  - name: "MIMIC-CXR-JPG v2.1.0"
    doi: "10.13026/jsn5-t979"
    accessNote: "Available separately via PhysioNet subject to credentialing and Data Use Agreements."
limitations: "Intended for research and methodological evaluation only. Not a clinically validated diagnostic system and not for independent clinical decision-making."
bibtex: |
  @software{panghal_2026_brax_calibration_qa,
    author       = {Panghal, Vishesh},
    title        = {{BRAX-Calibration-QA: A Reproducible Framework for Calibration Quality Assurance in Chest Radiograph AI}},
    version      = {1.0.0},
    year         = {2026},
    publisher    = {Zenodo},
    doi          = {10.5281/zenodo.24997420},
    url          = {https://doi.org/10.5281/zenodo.24997420}
  }
---

## Overview

`BRAX-Calibration-QA` is a Python-based research software framework for auditing, correcting, and monitoring probability distortion induced by positive-class loss weighting under deidentified-date cohort shift and cross-institutional transfer in chest radiograph classifiers.

This entry documents the **public research software release** archived on Zenodo ([DOI: 10.5281/zenodo.24997420](https://doi.org/10.5281/zenodo.24997420)). It is not a peer-reviewed journal article or a clinical diagnostic system.

## Research Problem & Mechanism

Under class imbalance in chest radiography, training with positive-weighted binary cross-entropy (`pos_weight` `w = (N - N+) / N+ > 1`) is commonly used to counter rare-class under-prediction. Under population risk minimization, positive weighting shifts the Bayes-optimal logit by an additive constant `+ln w`:

`z_w(x) - z_u(x) ≈ ln w`

This systematic logit offset inflates predicted probabilities and Brier error—an artifact that can be mistaken for progressive post-deployment calibration decay. Post-hoc temperature scaling (`σ(z / T*)`) rescales logit dispersion without shifting the intercept, leaving the weighting offset unaddressed. Subtracting the known training offset (`z - ln w`) removes this loss-induced bias without model refitting, while prevalence-normalized monitoring remains essential to detect residual covariate shift, label shift, or domain transfer failure.

## Methodological Approach

The software release unifies three reproducible tiers:

- **Factorial training & evaluation:** Reproducible `2 × 2 × 3` factorial runs (`DenseNet-121` and `ResNet-50`, unweighted vs. positive-weighted BCE, three seeds `{42, 123, 2026}`) with patient-isolated temporal splitting and boundary-straddler exclusion.
- **Calibration comparators & inference:** Analytic weight offset (`z - ln w`), bounded Temperature Scaling, Brent Offset Calibration, and Platt Scaling with 5-fold patient-grouped cross-fitting and patient-clustered bootstrap confidence intervals.
- **QA monitoring & synthetic verification:** Prevalence-normalized Brier Skill Score (BSS), rolling predicted-vs.-observed prevalence checks, two-sided CUSUM drift simulation, selective referral simulation, and a standalone aggregate-only QA CLI (`qa_toolkit/qa_module.py`).

## Permitted Aggregate Findings (Archived Release Summary)

All metrics below are aggregate summaries archived in the public Zenodo v1.0.0 release (`results/permitted_aggregate_results/`), with zero patient-level records or row-level predictions exposed:

- **BRAX Cohort Separation:** `40,523` radiographs across Train (`N = 25,123`), Validation (`N = 7,098`), and Held-out Test (`N = 8,302` across `T1 = 1,879`, `T2 = 3,987`, `T3 = 2,436`) after excluding `444` images from `89` boundary-straddling patients.
- **Stratum `T3` Recalibration (Pleural Effusion, 3-seed ensemble):**
  - `DenseNet-121` Weighted BCE: Raw Brier `0.1079` → Temperature Scaling `0.1067` (`Δ = -0.0011`) → Analytic Offset `0.0284` (`Δ = -0.0795`, 95% CI `[-0.0893, -0.0697]`, `73.7%` Brier reduction).
  - `ResNet-50` Weighted BCE: Raw Brier `0.1227` → Analytic Offset `0.0291` (`Δ = -0.0936`, 95% CI `[-0.1022, -0.0844]`, `76.3%` reduction).
- **Preserved Residual & Negative Transfer Findings:**
  - Prevalence-normalized `DenseNet` Brier Skill Score (BSS) declines from `0.280` (`T1`) to `0.156` (`T3`) with residual joint intercept drift (`+0.448 → -0.445`), demonstrating that Brier score reduction is partly prevalence-driven and residual drift persists.
  - External stress test on `MIMIC-CXR-JPG` (`3,403` images, `3,041` studies, `289` patients): modest/pathology-dependent AUROC (Pleural Effusion `0.688` unweighted / `0.668` weighted; Cardiomegaly `0.523`–`0.525`). While analytic offset improves Brier on Cardiomegaly (`-0.0579`) and Pneumonia (`-0.0095`), it worsens Edema (`+0.0217`), and **BSS remains `< 0` across all conditions**.

## Quickstart (CPU-Only Synthetic Verification)

Researchers can verify software behavior and the QA CLI prototype without downloading credentialed PhysioNet cohorts:

```bash
python -m pytest tests/
python examples/quickstart.py

python qa_toolkit/qa_module.py \
  --predictions examples/synthetic_predictions.csv \
  --weight 16.143 \
  --target "Pleural Effusion" \
  --logit-column logit \
  --date-column study_date \
  --window 100 \
  --outdir qa_out
```

## Reproducibility & Data Governance

In strict compliance with PhysioNet Credentialed Data Use Agreements:

- The public software release contains **no** chest radiographs, **no** patient/study/image identifiers, **no** real cohort manifests, **no** row-level predictions or logits, and **no** trained model weights.
- Researchers must independently obtain PhysioNet credentialing, complete CITI human-subjects training, and sign Data Use Agreements for `BRAX v1.1.0` (`10.13026/grwk-yh18`) and `MIMIC-CXR-JPG v2.1.0` (`10.13026/jsn5-t979`).

## Limitations

1. **Retrospective evaluation only:** No prospective silent-shadow or clinical trial evaluation was performed.
2. **Deidentified-date semantics:** BRAX `StudyDate` values are HIPAA-deidentified 8-digit integers preserving intra-patient intervals; `47` (`T1`–`T2`) and `55` (`T2`–`T3`) patients overlap across test strata (`0` overlap `T1`–`T3`).
3. **Report-derived labels:** Labels use NLP extraction under `u_zero` semantics rather than multi-radiologist consensus reads.
4. **External generalization:** Zero-retraining logit correction removes loss-weighting bias only; it does not resolve cross-institutional covariate shift (`BSS < 0` on MIMIC).
5. **Not a medical device:** Calibrated probabilities do not guarantee clinical utility; the framework is for research QA evaluation only.

## Key References Cited in Release

- Reis, E. P., et al. (2022). *BRAX, a Brazilian labeled chest X-ray dataset.* Scientific Data, 9, 487. [https://doi.org/10.1038/s41597-022-01608-8](https://doi.org/10.1038/s41597-022-01608-8)
- Johnson, A. E. W., et al. (2019). *MIMIC-CXR, a de-identified publicly available database of chest radiographs with free-text reports.* Scientific Data, 6, 317. [https://doi.org/10.1038/s41597-019-0322-0](https://doi.org/10.1038/s41597-019-0322-0)
- Guo, C., Pleiss, G., Sun, Y., & Weinberger, K. Q. (2017). *On Calibration of Modern Neural Networks.* ICML, 1321–1330.
- Caplin, A., Martin, D., & Marx, P. (2022). *Calibrating for Class Weights by Modeling Machine Learning.* [arXiv:2205.04613](https://arxiv.org/abs/2205.04613)
