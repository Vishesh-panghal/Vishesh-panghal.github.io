---
title: "Multimodal Fusion under Missing Modalities: A Theoretical and Empirical Study of Interaction Learning"
shortTitle: "Multimodal Interaction Learning"
summary: "Theoretical framework and reproducible Python benchmark demonstrating that population interaction energy surviving modality erasure does not imply empirical learnability or architectural utility."
area: "Multimodal Learning"
kind: "research-software"
status: "software-released"
statusLabel: "Research software released"
visibility: "public"
released: "2026-12-02"
lastUpdated: "2026-12-02"
version: "v1.0.0"
license: "MIT (code) · CC BY 4.0 (synthetic datasets & figures)"
languages:
  - "Python"
featured: true
order: 2
links:
  doi: "https://doi.org/10.5281/zenodo.24757410"
  conceptDoi: "https://doi.org/10.5281/zenodo.24757409"
  orcid: "https://orcid.org/0009-0004-9355-2011"
  repository: "https://github.com/Vishesh-panghal/multimodal-interaction-learning"
  releaseTag: "https://github.com/Vishesh-panghal/multimodal-interaction-learning/releases/tag/v1.0.0"
relatedDatasets:
  - name: "Canonical synthetic experimental datasets (3,007 records)"
    accessNote: "Original synthetic datasets (aia_10 through aia_13) released under CC BY 4.0 with SHA-256 manifests inside the Zenodo archive."
limitations: "Synthetic benchmark with independent input modalities, MCAR erasure, and discrete cosine RFF candidate architectures; preserves both favorable and negative empirical findings."
bibtex: |
  @misc{panghal2026multimodal,
    title        = {Multimodal Fusion under Missing Modalities: A Theoretical and Empirical Study of Interaction Learning},
    author       = {Panghal, Vishesh},
    year         = {2026},
    doi          = {10.5281/zenodo.24757410},
    url          = {https://doi.org/10.5281/zenodo.24757410},
    note         = {Code and reproducibility archive v1.0.0}
  }
---

## Overview

`Multimodal Interaction Learning` is a standalone research code and reproducibility archive (`v1.0.0`, [DOI: 10.5281/zenodo.24757410](https://doi.org/10.5281/zenodo.24757410)) examining whether population interaction information justifies additional multimodal architectural complexity when modalities are erased or missing.

This page documents the **public research software, synthetic benchmark, and CC BY 4.0 figure suite**. Any accompanying research manuscript remains separate from formal peer-reviewed publication listings until formally published.

## Theoretical Contributions & Decomposition

Building on functional ANOVA decompositions and usable-information theory, the framework separates four distinct quantities:

1. **Population interaction accessibility (`q_S V_S`):** Under independent input modalities and MCAR erasure, observed Bayes risk decomposes into noise floor plus lost interaction variances.
2. **Representation and learning deficit partition:** Exact Hilbert-space partition `V_S = B_S(f̂) + D_rep(S) + D_learn(S)` decomposing realized gain into representation deficit and learning deficit.
3. **Energy-only architectural insufficiency theorem:** Explicit equal-energy orthogonal Legendre targets (`f_A`, `f_B`) prove that any selector observing only population energy, compute costs, and erasure rates incurs strictly positive minimax regret whenever incremental compute penalty satisfies `0 < γ < v_0`.
4. **Environmental transfer under erasure:** Closed-form deterministic and randomized minimax regret bounds alongside component-level transfer factorization for frozen, explicitly mask-gated predictors.

## Confirmatory Benchmark & Preserved Negative Findings

Across `3,007` canonical experimental records (`aia_10`–`aia_13`, verified via SHA-256 manifests) and a `20`-seed confirmatory benchmark (`aia_13_results.csv`, seeds `1301`–`1320`, `48` configurations per seed per setting, `df = 19`):

- **Setting A — Target Retraining:**
  - `Source Re-Masking`: Mean regret `0.001361`, Exact Selection Accuracy `87.40%`.
  - `Target Validation (N = 1000)`: Mean regret `0.011579`, Accuracy `67.81%`.
  - `Always Additive`: Mean regret `0.015098`, Accuracy `64.17%`.
  - `Population Energy Transfer`: Mean regret `0.069146`, Accuracy `18.75%`.
  - Relative to Population Energy Transfer, Source Re-Masking reduces mean regret by `98.03%` and improves exact selection accuracy by `68.65` percentage points (all 6 primary seed-level paired `t`-tests `p_Holm <= 1.56 × 10^-6`; exact Wilcoxon `W = 0`, `p = 1.91 × 10^-6`).
- **Setting B — Frozen Mask-Gated Deployment (Mixed Result Preserved):**
  - Under the frozen-bank oracle (models fit on clean source data without target retraining), `Naive Reference` achieves lower mean regret (`0.153483` vs. `0.182038` for Source Re-Masking), whereas `Source Re-Masking` achieves higher exact selection accuracy (`55.94%` vs. `54.06%`). Neither policy dominates across all deployment regimes.
- **Exploratory Negative Gate (`AIA-11`):**
  - The matched-energy factorial learnability sweep (`720` records) preserves the negative exploratory gate disclosure (`H = 3.1984`, `p = 0.52518 > 0.001`).

## Reproducibility Workflows

```bash
# Verify statistics, mathematical checks, and regenerate all 7 figures (~25 seconds)
make verify

# Full end-to-end experimental regeneration in an isolated sandbox (~3 minutes CPU)
make reproduce
```

## Limitations

- **Independent input modalities:** Functional ANOVA orthogonality assumes product measures across input channels.
- **Data-independent erasure:** Theoretical guarantees assume missing-completely-at-random (MCAR) erasure.
- **Synthetic benchmarks & RFF learners:** Controlled synthetic generators and convex cosine random-feature ridge regression models are used rather than real-world multimodal datasets or SGD-trained deep networks.
- **Discrete architecture bank:** Evaluates a discrete candidate bank `{Add, Pair, Joint}` rather than continuous architecture search.
