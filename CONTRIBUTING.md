# 🤝 Contributing to India Schema

Thank you for your interest in contributing! **India Schema** is an open-source data dictionary for standardized Indian civic and government datasets. Every contribution — whether it's a new dataset, a correction, or a documentation fix — makes this resource more useful for the entire community.

---

## 📖 Table of Contents

- [What Can I Contribute?](#-what-can-i-contribute)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Adding a New Dataset](#-adding-a-new-dataset)
- [Fixing an Existing Dataset](#-fixing-an-existing-dataset)
- [Dataset Quality Standards](#-dataset-quality-standards)
- [Pull Request Process](#-pull-request-process)
- [Code of Conduct](#-code-of-conduct)
- [File & Format Reference](#-file--format-reference)
- [Need Help?](#-need-help)

---

## 🌱 What Can I Contribute?

| Contribution Type | Examples |
|---|---|
| **New datasets** | PIN codes, state codes, IATA codes, LGD village codes, holiday calendars |
| **Corrections** | Fixing typos, wrong LGD codes, outdated district names |
| **Aliases** | Adding regional spelling variants for existing entries |
| **Documentation** | Improving this guide, adding source citations |
| **Scripts** | Improving the converter, adding validation checks |
| **Web UI** | Bug fixes or improvements to `index.html` / `page/index.html` |

---

## 📁 Project Structure

```
india-schema/
├── data/                          ← All datasets live here
│   ├── countries/
│   │   ├── countries.csv          ← ✅ Edit this
│   │   ├── countries.parquet      ← 🔄 Auto-generated (do not edit)
│   │   └── countries.json         ← 🔄 Auto-generated (do not edit)
│   └── districts_of_india/
│       ├── districts_of_india.csv
│       ├── districts_of_india.parquet
│       └── districts_of_india.json
│
├── scripts/
│   ├── convert_to_formats.py      ← Conversion script
│   └── requirements.txt           ← Python dependencies
│
├── page/index.html                ← Schema viewer web UI
├── index.html                     ← Landing page
└── CONTRIBUTING.md                ← This file
```

**Golden Rule: Always edit the `.csv` file. Never manually edit `.parquet` or `.json` files.**

---

## 🚀 Getting Started

### Prerequisites

- **Git** — [git-scm.com](https://git-scm.com)
- **Python 3.9+** — [python.org](https://www.python.org)
- A GitHub account

### Fork & Clone

```bash
# 1. Click "Fork" on the GitHub repo page, then clone your fork:
git clone https://github.com/<your-username>/india-schema.git
cd india-schema

# 2. Set the upstream remote so you can pull future updates:
git remote add upstream https://github.com/<original-owner>/india-schema.git
```

### Install Python Dependencies

```bash
# Create a virtual environment (recommended)
python3 -m venv .venv
source .venv/bin/activate       # macOS / Linux
# .venv\Scripts\activate        # Windows

# Install required packages
pip install -r scripts/requirements.txt
```

---

## ➕ Adding a New Dataset

### Step 1 — Check for Existing Issues

Before starting, search [GitHub Issues](../../issues) to see if someone is already working on this dataset.  
If not, open an issue titled `[Dataset Proposal] <Dataset Name>` so others know it's in progress.

### Step 2 — Create a Branch

```bash
git checkout -b feat/add-pin-codes
```

### Step 3 — Create the Data Folder

The folder name must match the CSV filename (lowercase, underscores only):

```
data/
└── pin_codes/
    └── pin_codes.csv       ← your new file goes here
```

### Step 4 — Prepare Your CSV

**Minimum requirements:**

| Rule | Detail |
|---|---|
| **Header row** | First row must be a header |
| **Encoding** | UTF-8 (or UTF-8 with BOM) |
| **Column naming** | `snake_case` — e.g. `state_code`, not `State Code` |
| **Source column** | Include a `source` or note column if data differs across sources |
| **No blank rows** | Remove trailing empty lines |

**Recommended schema pattern** (mirroring existing datasets):

```
raw_value, standard_value, [code_column], [notes]
```

Example — `pin_codes.csv`:
```csv
pin_code,district,state,state_code,lgd_district_code
110001,Central Delhi,Delhi,7,77
110002,North Delhi,Delhi,7,80
```

### Step 5 — Generate Parquet + JSON

```bash
python scripts/convert_to_formats.py --folder pin_codes
```

You should see output like:
```
[OK]   ✓  pin_codes  |  CSV 230.4KB → Parquet 42.1KB  JSON 680.2KB  (0.31s)
```

### Step 6 — Verify Your Data

```bash
# Quick Python check
python3 - <<'EOF'
import pandas as pd
df = pd.read_parquet("data/pin_codes/pin_codes.parquet")
print(f"Rows: {len(df)}, Columns: {list(df.columns)}")
print(df.head())
EOF
```

### Step 7 — Commit

```bash
git add data/pin_codes/
git commit -m "feat(data): add pin_codes dataset

Source: India Post / Data.gov.in
Rows: 19,100 | Columns: pin_code, district, state, state_code, lgd_district_code"
```

---

## ✏️ Fixing an Existing Dataset

1. Edit **only** the `.csv` file
2. Re-run the converter for that folder:
   ```bash
   python scripts/convert_to_formats.py --folder countries --force
   ```
3. Commit with a clear message:
   ```bash
   git commit -m "fix(countries): correct standard name for Timor-Leste"
   ```

---

## ✅ Dataset Quality Standards

Your dataset will be reviewed against these criteria:

### Required
- [ ] CSV has a header row with `snake_case` column names
- [ ] No fully blank rows or columns
- [ ] File saved as UTF-8
- [ ] Parquet and JSON auto-generated and committed
- [ ] Source of the data is cited (in PR description if not in the file)

### Strongly Recommended
- [ ] A "canonical / standard" column distinct from raw alias column (see `countries.csv`)
- [ ] A `notes` column for ambiguous or disputed entries
- [ ] Verified against an official source (government portal, ISO standard, etc.)

### Not Accepted
- ❌ Proprietary data that cannot be redistributed
- ❌ Personally Identifiable Information (PII)
- ❌ Datasets duplicating an already-existing folder without clear improvement

---

## 🔃 Pull Request Process

1. **Push your branch** to your fork:
   ```bash
   git push origin feat/add-pin-codes
   ```

2. **Open a Pull Request** against the `main` branch of the original repo.

3. **Fill in the PR template**:
   - Dataset name and description
   - Source URL(s)
   - Row count and column list
   - Any known data gaps or caveats

4. **A maintainer will review** — expect feedback within a few days.

5. **Address review comments** by pushing additional commits to the same branch.

6. Once approved, a maintainer will **merge** your PR.

### PR Title Format

```
feat(data): add <dataset_name> dataset
fix(data): correct <dataset_name> — <brief reason>
docs: improve contributing guide
chore(scripts): add validation to converter
```

---

## 🌐 Sources We Trust

All official Government sources only

Always include the source URL in your PR description.

---

## 📄 License

By contributing, you agree that your contributions will be licensed under the **MIT License** that covers this project. Ensure the data you contribute is compatible with this license (public domain or similarly permissive).

---

## 📚 File & Format Reference

### CSV → Parquet → JSON Pipeline

```
data/<folder>/<name>.csv
       ↓  (python scripts/convert_to_formats.py)
data/<folder>/<name>.parquet   ← columnar, compressed, fast for analysis
data/<folder>/<name>.json      ← array of objects, good for web/APIs
```

### Accessing Data via GitHub Raw URLs (after merge)

```
CSV:
https://raw.githubusercontent.com/<owner>/india-schema/main/data/<folder>/<file>.csv

JSON:
https://raw.githubusercontent.com/<owner>/india-schema/main/data/<folder>/<file>.json

Parquet:
https://raw.githubusercontent.com/<owner>/india-schema/main/data/<folder>/<file>.parquet
```

### Loading in Python

```python
import pandas as pd

# From local file
df = pd.read_csv("data/countries/countries.csv")
df = pd.read_parquet("data/countries/countries.parquet")

# From GitHub (after merge)
url = "https://raw.githubusercontent.com/<owner>/india-schema/main/data/countries/countries.csv"
df = pd.read_csv(url)
```

### Loading in JavaScript (web)

```javascript
const response = await fetch(
  "https://raw.githubusercontent.com/<owner>/india-schema/main/data/countries/countries.json"
);
const countries = await response.json();
```

---

## ❓ Need Help?

- **Found a bug?** → [Open an Issue](../../issues/new?template=bug_report.md)
- **Proposing a dataset?** → [Open an Issue](../../issues/new?template=dataset_proposal.md)
- **General question?** → [Start a Discussion](../../discussions)


