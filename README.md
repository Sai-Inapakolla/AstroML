# Stellar_ML

### Astronomical Object Classification & Cosmic Distance Estimation System

---

## Overview

**Stellar_ML** is an astronomy-focused machine learning project designed to classify astronomical objects and estimate cosmological distance using astrophysical observational parameters.

The system combines:

- Machine Learning
- Astrophysics
- Astronomical Feature Engineering
- Redshift Analysis
- Cosmological Distance Estimation
- Scientific Data Processing

Unlike traditional beginner ML projects, Stellar_ML was built with a research-oriented approach using domain-specific astrophysical feature engineering and scientific interpretation pipelines.

The project classifies celestial objects into:

- GALAXY
- QSO (Quasar)
- STAR

In addition to classification, the system also predicts:

- Redshift
- Approximate cosmic distance
- Confidence score
- Scientific interpretation of the prediction

---

# Scientific Motivation

Modern astronomical sky surveys generate massive amounts of observational data every day.

Manual analysis of celestial objects is increasingly difficult because of the scale of modern astronomical datasets.

Machine learning can assist astronomers by:

- Automating astronomical object classification
- Detecting astrophysical patterns
- Estimating cosmological properties
- Processing large-scale survey data efficiently
- Supporting observational astronomy workflows

Stellar_ML was developed to explore how AI systems can assist in understanding the universe through intelligent astrophysical analysis.

---

# Core Objectives

The project aims to:

- Classify astronomical objects using photometric features
- Predict redshift values for deep-space objects
- Estimate cosmic distances using astrophysical calculations
- Engineer domain-specific astronomical features
- Improve classification reliability using custom STAR correction logic
- Build a scalable astronomy + AI research system

---

# Key Features

## Astronomical Object Classification

The system predicts whether an object belongs to:

- GALAXY
- QSO (Quasar)
- STAR

using machine learning classification models.

---

## Redshift Prediction

The project predicts cosmological redshift values for distant astronomical objects.

For:

- GALAXIES → redshift estimation applied
- QSOs → high-redshift quasar estimation applied
- STARS → near-zero redshift interpretation used

---

## Cosmic Distance Estimation

The system converts predicted redshift into approximate cosmic distance using Hubble-law-inspired astrophysical calculations.

Distance outputs include:

- Megaparsecs (Mpc)
- Billion light-years

---

## Confidence Scoring

Prediction confidence percentages are generated to evaluate model certainty.

---

## Scientific Interpretation Engine

The project generates astronomy-style interpretation outputs explaining:

- Object nature
- Distance implications
- Cosmological meaning
- Astrophysical context

---

## STAR Override Logic

One of the most advanced components of the project is the custom STAR correction system.

Because STAR objects showed lower recall during testing, the system implements:

- Photometric rule-based validation
- Spectral pattern analysis
- Confidence-region correction
- STAR override decision logic

This hybrid approach combines machine learning with astrophysical heuristics.

---

# Project Architecture

```text
Astronomical Survey Dataset
            ↓
Data Cleaning & Preprocessing
            ↓
Astrophysical Feature Engineering
            ↓
Machine Learning Models
            ↓
Classification Prediction
            ↓
STAR Validation & Override Logic
            ↓
Redshift Prediction
            ↓
Cosmic Distance Estimation
            ↓
Scientific Interpretation Output
```

---

# Technologies Used

| Technology | Purpose |
|---|---|
| Python | Core Programming |
| Pandas | Data Processing |
| NumPy | Numerical Computation |
| Scikit-Learn | Machine Learning Utilities |
| XGBoost | Primary ML Models |
| Joblib | Model Serialization |
| Matplotlib | Visualization |
| Jupyter Notebook | Experimentation |

---

# Dataset & Astronomical Parameters

The project works with astrophysical observational data containing:

- Right Ascension (alpha)
- Declination (delta)
- UV photometric filters
- Green spectral filters
- Red spectral filters
- Near-IR filters
- IR filters
- Redshift values

These parameters are used to model spectral behavior and classify celestial objects.

---

# Advanced Astrophysical Feature Engineering

One of the strongest aspects of Stellar_ML is its extensive astronomy-inspired feature engineering pipeline.

---

## Color Index Features

```text
u-g
g-r
r-i
i-z
```

These represent spectral color relationships used heavily in astronomical classification.

---

## Spectral Features

```text
spectral_slope
spectral_drop
redness_index
Blue_axis
```

These features help model spectral energy distribution behavior.

---

## Flux Ratio Features

```text
u_g_ratio
g_r_ratio
r_i_ratio
i_z_ratio
uv_ir_ratio
```

Used to analyze photometric intensity relationships.

---

## Brightness & Distribution Features

```text
brightness_spread
flux_mean
flux_max
total_flux
flux_concentration
uv_dominance
spread_ratio
flux_skew
```

These capture energy distribution patterns across filters.

---

## Advanced Statistical Features

```text
spectral_entropy
color_sharpness
uv_peak_ratio
red_tail_strength
sed_uniformity
blue_red_gradient
```

These engineered features improve astrophysical pattern detection.

---

# Machine Learning Models

## Primary Classification Model

### XGBoost Classifier

The main production classification system uses:

- 500 estimators
- Optimized depth tuning
- Weighted training for STAR class balancing
- Stratified sampling
- Regularization support

### Current Accuracy

## ~90.1%

---

## Strengths

- Excellent GALAXY prediction
- Strong QSO classification
- Reliable confidence estimation
- Robust astrophysical feature handling

---

## Known Challenges

The STAR class remains the most difficult category because some stellar observations overlap spectrally with:

- QSOs
- GALAXIES

This is why the project includes custom STAR override correction logic.

---

# Redshift Regression Models

The project also includes:

- XGBoost Regressor models
- Galaxy-specific redshift estimation
- Distance approximation calculations

These models support cosmological interpretation of deep-space objects.

---

# Example Output

```text
🔭 Astronomical Analysis Result
Object Type: QSO
Confidence: 79.52%
Estimated Redshift: 0.85
Distance: 3621.77 MPC (~11.81 billion light-years)

Conclusion:
This object is an extremely distant quasar located in the far reaches of the universe.
```

---

# Repository Structure

```text
Stellar_ML/
│
├── data/
│   └── sample.txt
│
├── src/
│   ├── preprocess.py
│   ├── predict.py
│   ├── train.py
│   ├── astronomical_calcualtions.py
│   └── __init__.py
│
├── models/
│   ├── XGBClassifier_model.pkl
│   ├── xgb_redshift_model.pkl
│   ├── classifier_columns.pkl
│   └── label_encoder.pkl
│
├── main.py
├── requirements.txt
└── README.md
```

---

# Installation

## Clone Repository

```bash
git clone https://github.com/Gauravvv15/Stellar_ML.git
```

---

## Navigate Into Project

```bash
cd Stellar_ML
```

---

## Install Dependencies

```bash
pip install -r requirements.txt
```

---

# Running the Project

```bash
python main.py
```

The program will request astronomical observational values including:

- alpha
- delta
- UV filter values
- Green filter values
- Red filter values
- Near-IR values
- IR values

The system then performs:

1. Feature engineering
2. Classification prediction
3. STAR correction validation
4. Redshift estimation
5. Distance calculation
6. Scientific interpretation generation

---

# Scientific Visualization Support

The repository can support:

- Confusion matrices
- Accuracy comparison plots
- Feature importance graphs
- Astronomical distribution charts
- Spectral relationship plots
- Correlation heatmaps
- Redshift distribution analysis

These visualizations significantly improve interpretability of astrophysical ML systems.

---

# Applications

Stellar_ML has potential applications in:

- Astronomical survey preprocessing
- Automated celestial object analysis
- Space observation support systems
- Scientific machine learning research
- Educational astrophysics systems
- AI-assisted astronomy workflows
- Large-scale stellar catalog analysis

---

# Future Roadmap

Planned future improvements include:

- Deep learning integration
- CNN-based astronomical classification
- Real-time NASA/ESA API integration
- Streamlit deployment
- Interactive visualization dashboard
- Improved STAR recall optimization
- Hyperparameter tuning
- Research-grade astrophysical simulations
- Explainable AI for astronomy
- Large-scale astronomical survey support

---

# Research & Portfolio Value

This repository was developed as part of a broader astronomy-focused machine learning journey exploring the intersection of:

- Artificial Intelligence
- Astrophysics
- Space Science
- Scientific Computing

The project demonstrates:

- Real-world machine learning workflows
- Scientific feature engineering
- Domain-specific problem solving
- Research-oriented system design
- Astronomy-focused AI development

---

# Contributing

Contributions and scientific improvements are welcome.

To contribute:

1. Fork the repository
2. Create a feature branch
3. Commit changes
4. Submit a pull request

---

# License

This project is licensed under the MIT License.

---

# Author

### Gauravv

AIML Student | Astronomy ML Enthusiast | Space Science Explorer

Focused on building machine learning systems for:

- Astronomy
- Exoplanet intelligence
- Stellar analysis
- Astrophysical classification
- Space-science AI systems

---

# Final Vision

Stellar_ML represents the idea of combining machine learning with astrophysics to build intelligent systems capable of understanding astronomical data.

The long-term vision is to evolve this project into a larger astronomy intelligence platform capable of assisting scientific astronomical analysis and future research-oriented AI workflows.

