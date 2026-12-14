// IS6400 Business Data Analytics — Unabridged Textbook-Grade Bilingual Lectures (W01–W11)
window.LECTURES_DATA = [
  {
    "id": "W01",
    "stage": "STAGE I · DATA & REGRESSION",
    "code": "W01",
    "titleEn": "Introduction to Business Data Analytics, CRISP-DM & Python Stack",
    "titleZh": "商业数据分析导论、CRISP-DM 流程框架与 Python 矩阵基础",
    "pdf": "resources/slides/W01_Intro_BDA.pdf",
    "examTag": "基础框架",
    "sections": [
      {
        "titleEn": "1. What Is Data Analytics & Core Business / ML Applications",
        "titleZh": "1. 商业数据分析本质与核心商业/机器学习应用场景",
        "slide": 12,
        "paragraphs": [
          {
            "en": "Data Analytics is the process of automatically discovering useful, non-trivial information in large data repositories by blending traditional statistical data analysis with sophisticated machine learning algorithms to support high-scale managerial decision-making.",
            "zh": "商业数据分析（Business Data Analytics）是将传统统计分析与现代机器学习算法结合，从海量数据仓库中自动发现有价值的非平凡规律，直接支撑大规模商业决策的过程。"
          },
          {
            "en": "Core Business Applications: Pricing (consumer/industrial goods & contracts), Customer Segmentation (targeting in retail, insurance, credit cards), Merchandising (assortment, quantities, inventory replenishment/transshipment across retail stores), Location Optimization (bank branches, ATMs, service centers), and Social Media Analysis (trends & customer perceptions).",
            "zh": "五大核心商业应用场景：① 定价策略（消费品/工业品与合约定价）；② 客户细分（零售、保险、信用卡精准营销）；③ 商品配货与库存调度（品类组合、补货与门店间调拨）；④ 网点选址优化（银行网点、ATM、服务中心）；⑤ 社交媒体舆情分析（热点趋势与消费者口碑）。"
          },
          {
            "en": "Core Machine Learning Applications: Market analysis, risk analysis & management, fraud and outlier detection, text/web mining, image recognition, stock forecasting, and stream data mining.",
            "zh": "核心机器学习应用：市场分析、风险分析与管理、欺诈与异常检测（Fraud & Outlier Detection）、文本与网页挖掘、图像识别、股价预测与实时流数据挖掘。"
          }
        ],
        "table": {
          "headers": [
            "BDA Task Type",
            "Target Y",
            "Representative Models in IS6400",
            "Business Case"
          ],
          "rows": [
            [
              "Regression (Supervised)",
              "Continuous number",
              "OLS, Ridge, Lasso, Regression Tree",
              "Airbnb log_price, Egg weekly sales"
            ],
            [
              "Classification (Supervised)",
              "Discrete category",
              "Decision Tree, RF, AdaBoost, Stacking, SVM",
              "Telecom Churn, Credit Card Fraud"
            ],
            [
              "Clustering (Unsupervised)",
              "None (no label)",
              "K-Means, Bisecting K-Means, Hierarchical, DBSCAN",
              "Customer / Social segmentation, Post office siting"
            ],
            [
              "Time Series Forecasting",
              "Sequential Y_t",
              "SMA, WMA, SES, DMV, Holt-Winters (ETS), ARIMA/SARIMA, LSTM",
              "Shampoo/Heater demand, Bitcoin price, Weather"
            ]
          ]
        }
      },
      {
        "titleEn": "2. CRISP-DM Six-Phase Iterative Process",
        "titleZh": "2. CRISP-DM 跨行业数据挖掘六阶段闭环流程",
        "slide": 30,
        "paragraphs": [
          {
            "en": "The Cross-Industry Standard Process for Data Mining (CRISP-DM), proposed in the 1990s by a European consortium, organizes any BDA project into six iterative phases with backtracking for model refinement: (1) Business Understanding (translate business problem into analytical/ML objective) → (2) Data Understanding (explore raw sources, distributions, quality) → (3) Data Preparation (clean, transform, construct features — Steps 1–3 typically account for ~80% of total project time!) → (4) Model Building → (5) Testing & Evaluation (generalization error & business impact) → (6) Deployment.",
            "zh": "跨行业数据挖掘标准流程（CRISP-DM）把任何数据分析项目组织为六个**可回溯迭代**的阶段：① 业务理解（把商业痛点翻译为回归/分类/聚类/时序任务）→ ② 数据理解（摸清数据源、分布与质量缺陷）→ ③ 数据准备（清洗、变换与特征构建——**前三步通常占据 60%–80% 的项目总时间**）→ ④ 模型构建 → ⑤ 测试与评估（评估泛化误差与商业收益）→ ⑥ 部署上线。"
          }
        ]
      },
      {
        "titleEn": "3. Course Roadmap, Deep Learning / LLMs & Python Matrix Stack",
        "titleZh": "3. 课程路线、生成式 AI/大模型概念与 Python 矩阵基础",
        "slide": 41,
        "paragraphs": [
          {
            "en": "Deep Learning, Generative AI & LLMs: Deep Learning provides the framework for prediction/classification; Generative AI extends it to synthesize text, images, and video. Large Language Models (LLMs) (e.g., GPT) are large Transformer neural networks trained on massive text corpora using Attention—which examines multiple words simultaneously to capture long-range relationships rather than reading word by word.",
            "zh": "深度学习、生成式 AI 与大语言模型（LLMs）：深度学习提供预测与分类框架；生成式 AI 进一步生成文本、图像与视频；大语言模型（如 GPT）是基于 Transformer 架构与**注意力机制（Attention）**在海量语料上训练的模型，能同时关注句中多个词以捕捉长距离语义关联，而非逐词顺序阅读。"
          },
          {
            "en": "Course Tech Stack: Anaconda / Jupyter Notebook, Google Colab, `scikit-learn` (classical ML), and `TensorFlow` (deep learning). In Tutorial 1, tabular records sit in `pandas.DataFrame` (`df.loc[idx]`), converting via `.to_numpy()` to 2D arrays where `.T` transposes and `axis=0` aggregates per column.",
            "zh": "课程技术栈：Anaconda / Jupyter Notebook、Google Colab、`scikit-learn`（传统机器学习）与 `TensorFlow`（深度学习）。Tutorial 1 核心：`pd.DataFrame` 用 `.loc[i]` 读写行，`.to_numpy()` 转为二维矩阵后 `.T` 求转置，`@` 做矩阵乘法，`np.sum(M, axis=0)` 按列求和。"
          }
        ],
        "formula": "$$\\begin{aligned}\nA \\in \\mathbb{R}^{n \\times p}\\;(n\\text{ 样本},\\; p\\text{ 特征}), \\qquad & A^T \\in \\mathbb{R}^{p \\times n} \\\\\n\\theta^T x &= \\sum_{j=1}^{p}\\theta_j x_j\n\\end{aligned}$$",
        "code": "import pandas as pd, numpy as np\ndf = pd.DataFrame(columns=['id', 'grade', 'score'])\ndf.loc[0] = [101, 1, 95]\ndf.loc[1] = [102, 2, 100]\nM = df[['score', 'grade']].to_numpy()\nprint(M.T)                  # Transpose: 2x2\nprint(np.sum(M, axis=0))    # Column sums -> [195, 3]",
        "pitfall": "提交或写代码题时注意：`axis=0` 是沿着行方向压缩（求每一列的汇总），`axis=1` 是求每一行的汇总，切勿记反。"
      }
    ]
  },
  {
    "id": "W02",
    "stage": "STAGE I · DATA & REGRESSION",
    "code": "W02",
    "titleEn": "Predictive Analytics, Linear Regression, GD & Regularization",
    "titleZh": "预测分析、线性回归、参数训练与过拟合正则化",
    "pdf": "resources/slides/W02_Linear_Regression.pdf",
    "examTag": "核心必考",
    "sections": [
      {
        "titleEn": "1. Prediction Terminology, Simple Linear Regression & 4 Assumptions",
        "titleZh": "1. 预测术语对照、一元线性回归与四大核心假设（LINE）",
        "slide": 12,
        "paragraphs": [
          {
            "en": "Simple Linear Regression models a continuous target $Y$ from one predictor $X$: $Y = \\beta_0 + \\beta_1 X + \\varepsilon$, where $\\beta_0$ is the intercept (baseline value), $\\beta_1$ is the slope (expected change in $Y$ per 1-unit increase in $X$), and $\\varepsilon \\sim \\mathcal{N}(0, \\sigma^2)$ is zero-mean Gaussian random error. Under one predictor, $\\hat{\\beta}_1 = \\frac{\\text{Cov}(X,Y)}{s_X^2} = r\\frac{s_Y}{s_X}$ and $\\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1 \\bar{x}$.",
            "zh": "一元线性回归用单个自变量 $X$ 预测连续因变量 $Y = \\beta_0 + \\beta_1 X + \\varepsilon$：截距 $\\beta_0$ 是 $X=0$ 时的基准值，斜率 $\\beta_1$ 表示 $X$ 每增加 1 单位时 $Y$ 的期望变化，误差 $\\varepsilon \\sim \\mathcal{N}(0,\\sigma^2)$。一元情形下斜率直接与第 3 讲协方差/相关系数打通：$\\hat{\\beta}_1 = \\frac{\\text{Cov}(X,Y)}{s_X^2} = r\\frac{s_Y}{s_X}$。"
          },
          {
            "en": "Four Core Assumptions of Linear Regression (LINE): (1) Linearity between $X$ and $Y$; (2) Independence of observations; (3) Normality of $Y$ at each value of $X$ ($Y \\mid X \\sim \\mathcal{N}(\\theta^T x, \\sigma^2)$); (4) Equal variance / Homoscedasticity (homogeneity of variances across all $X$).",
            "zh": "线性回归四大前提假设（口诀 **LINE**）：① **L**inearity 线性关系；② **I**ndependence 观测相互独立；③ **N**ormality 条件正态性（给定 $X$ 时误差服从正态分布）；④ **E**qual variance 方差齐性/同方差性（Homoscedasticity，各处误差波动幅度一致）。"
          },
          {
            "en": "Interpreting Regression Output (California Egg Sales Classroom Example): `Estimate` gives fitted coefficients (e.g., $\\text{Cases} = 153{,}414 - 554 \\times \\text{Egg Price}$); `Std. Error` measures slope uncertainty (approx. 95% confidence interval $\\approx \\text{Estimate} \\pm 2 \\times \\text{SE}$); `p-value` tests the null hypothesis $H_0: \\beta_j = 0$. Warning: Avoid extrapolation outside the observed sample range of $X$! Always investigate outliers (e.g., Easter weeks 40 & 91) before dropping them—they often reveal missing key predictors.",
            "zh": "回归输出表解读（课堂加州鸡蛋销量原例）：`Estimate` 为系数估计值（如销量 $= 153{,}414 - 554 \\times$ 蛋价）；`Std. Error` 衡量估计不确定性（约 $\\text{Estimate} \\pm 2\\,\\text{SE}$ 为 95% 置信区间）；`p-value` 检验原假设“真实斜率为 0”。**两大警示**：① 切忌超出样本 $X$ 范围做**外推（Extrapolation）**；② 遇到异常点（如第 40/91 周复活节销量飙升）不要直接删，先排查是否漏了关键解释变量！"
          }
        ],
        "table": {
          "headers": [
            "Statisticians / 统计学",
            "Data Miners / 数据挖掘",
            "Social Scientists / 社科",
            "Meaning / 含义"
          ],
          "rows": [
            [
              "Independent Variable ($X$)",
              "Predictor Variable",
              "Explanatory Variable",
              "Input feature used to predict target / 用于预测的输入自变量"
            ],
            [
              "Dependent Variable ($Y$)",
              "Target Variable",
              "Response Variable",
              "Continuous/discrete outcome to predict / 需要预测的目标因变量"
            ]
          ]
        }
      },
      {
        "titleEn": "2. Multiple Linear Regression & Categorical Dummy Variables",
        "titleZh": "2. 多元线性回归与分类虚拟变量（Dummy Variable Trap）",
        "slide": 22,
        "paragraphs": [
          {
            "en": "Multiple Linear Regression combines $p$ predictors: $y = \\theta^T x + \\varepsilon = \\sum_{j=1}^{p} \\theta_j x_j + b + \\varepsilon$. Each coefficient $\\theta_j$ measures the expected change in $y$ for a 1-unit increase in $x_j$ while holding all other predictors constant.",
            "zh": "多元线性回归融合 $p$ 个自变量 $y = \\theta^T x + \\varepsilon$，每个系数 $\\theta_j$ 表示**控制其他特征不变**时，$x_j$ 每增 1 单位带来 $y$ 的平均变化。"
          },
          {
            "en": "To include a categorical variable with $k$ levels, create strictly $k - 1$ binary dummy (0/1) variables (`drop_first=True`). The omitted level is the base/reference level (all dummies = 0). Classroom Egg Example: `Easter = +32,729`, `PreEaster = +76,947`, `PostEaster = -22,096` are all measured relative to the omitted `Non-Easter` baseline. Keeping all $k$ dummies causes the Dummy Variable Trap (exact multicollinearity making $X^T X$ singular/uninvertible).",
            "zh": "含 $k$ 个类别的分类变量只能建 **$k-1$ 个 0/1 虚拟变量**（`pd.get_dummies(..., drop_first=True)`），省掉的那个类别就是**基准组（Base Level，所有虚拟变量全为 0）**。课堂鸡蛋例子：`Easter = +32,729`、`PreEaster = +76,947`、`PostEaster = -22,096` 全都是相对基准组 `Non-Easter` 的差值！若保留全部 $k$ 列会触发 **Dummy Variable Trap（完全多重共线性，$X^TX$ 不可逆）**。"
          }
        ],
        "formula": "$$\\begin{aligned}\n\\hat{L}(\\theta) &= \\frac{1}{n}\\sum_{i=1}^{n}(y_i - \\theta^T x_i)^2 \\\\\n\\nabla_\\theta L(\\theta) &= -2X^Ty + 2X^TX\\theta = 0 \\implies \\hat{\\theta}_{\\text{MLE}} = (X^T X)^{-1} X^T y\n\\end{aligned}$$"
      },
      {
        "titleEn": "3. Parameter Estimation: Normal Equations vs. Gradient Descent",
        "titleZh": "3. 参数估计：闭式正规方程 vs. 梯度下降迭代手算",
        "slide": 35,
        "paragraphs": [
          {
            "en": "Minimizing Sum of Squared Errors (equivalent to Gaussian Maximum Likelihood) yields the Normal Equations $\\hat{\\theta} = (X^T X)^{-1} X^T y$. However, when feature count $p$ is large, inverting $X^T X$ costs $O(np^2 + p^3)$ and becomes computationally prohibitive.",
            "zh": "令残差平方和梯度为 0（等价于高斯极大似然估计）可直接得到正规方程闭式解 $\\hat{\\theta}=(X^TX)^{-1}X^Ty$。但特征数 $p$ 很大时，矩阵求逆复杂度高达 $O(np^2+p^3)$，计算代价极高。"
          },
          {
            "zh": "梯度下降无需矩阵求逆，而是沿负梯度方向按学习率 $\\rho$（或 $\\eta$）逐步迭代更新参数。学习率太小收敛极慢，太大则会跨过谷底震荡发散！",
            "en": "Gradient Descent avoids matrix inversion by iteratively stepping opposite to the gradient using learning rate $\\rho$ (or $\\eta$). Too small $\\rho$ converges slowly; too large $\\rho$ overshoots the valley and diverges!"
          }
        ],
        "formula": "$$\\theta^{(\\tau+1)} = \\theta^{(\\tau)} - \\rho^{(\\tau)}\\,\\nabla L(\\theta^{(\\tau)})$$",
        "pitfall": "手算梯度下降务必注意公式中间是<b>减号</b>（往斜率反方向下山）！且在执行 Ridge/Lasso/GD 前必须做特征标准化（仅在 Train 上 fit `StandardScaler`）。",
        "worked": {
          "titleZh": "梯度下降两步手算原例（Slide 37）",
          "titleEn": "Gradient Descent 2-Step Hand-Calc (Slide 37)",
          "givenZh": "目标函数 $y = (x + 5)^2$，起点 $x_0 = -3$，学习率 $\\rho = 0.2$。",
          "givenEn": "Objective $y = (x + 5)^2$, starting point $x_0 = -3$, learning rate $\\rho = 0.2$.",
          "steps": [
            {
              "zh": "求一阶导数（梯度）",
              "en": "Compute first derivative (gradient)",
              "math": "$$y'(x) = 2(x + 5)$$"
            },
            {
              "zh": "第 1 步迭代：代入 $x_0 = -3$ 更新至 $x_1$",
              "en": "Step 1 update from $x_0 = -3$",
              "math": "$$x_1 = x_0 - \\rho\\,y'(x_0) = -3 - 0.2 \\times 2(-3 + 5) = -3 - 0.8 = -3.8$$"
            },
            {
              "zh": "第 2 步迭代：代入 $x_1 = -3.8$ 更新至 $x_2$",
              "en": "Step 2 update from $x_1 = -3.8$",
              "math": "$$x_2 = x_1 - \\rho\\,y'(x_1) = -3.8 - 0.2 \\times 2(-3.8 + 5) = -3.8 - 0.48 = -4.28$$"
            }
          ],
          "resultZh": "参数沿负梯度稳步逼近真实最小值 $x^* = -5$（$-3 \\to -3.8 \\to -4.28 \\to \\dots \\to -5$）。",
          "resultEn": "The iterate steadily approaches the true minimum $x^* = -5$ ($-3 \\to -3.8 \\to -4.28 \\to \\dots \\to -5$)."
        }
      },
      {
        "titleEn": "4. Overfitting, Train/Val/Test Split & Regularization (Lasso vs. Ridge)",
        "titleZh": "4. 欠拟合/过拟合、三集划分与正则化（Lasso L1 vs Ridge L2）",
        "slide": 46,
        "paragraphs": [
          {
            "en": "Underfitting yields large training error AND large test error (model too simple). Overfitting yields tiny training error yet large test error (model memorizes noise and fails to generalize). Always separate data into Training Set (fit parameters), Validation Set (tune hyperparameters like $\\lambda$), and held-out Test Set (final unbiased evaluation). Drawback of simple hold-out: fewer data remain for training.",
            "zh": "欠拟合（Underfitting）训练和测试误差都大（模型太简单）；过拟合（Overfitting）训练误差极小但测试误差很大（死记噪声、泛化差）。必须严格分离**训练集（拟合参数）**、**验证集（调超参 $\\lambda$ 选模型）**和**测试集（最终无偏评估）**；简单留出法的缺点是可用于训练的样本变少。"
          },
          {
            "en": "Regularization minimizes $\\sum(y_i - \\theta^T x_i)^2 + \\lambda \\cdot R(\\beta)$ where $\\lambda \\ge 0$ controls complexity ($\\lambda = 0$ reverts to OLS; very large $\\lambda$ shrinks all weights toward 0). Standardize features first and NEVER penalize the intercept $\\beta_0$.",
            "zh": "正则化在损失函数上叠加复杂度惩罚项 $\\lambda\\cdot R(\\beta)$（$\\lambda=0$ 退化为 OLS；$\\lambda$ 越大模型越简单、偏差越高）。使用前必须标准化特征，且**绝不惩罚截距 $\\beta_0$**。"
          }
        ],
        "table": {
          "headers": [
            "Model",
            "Objective Function",
            "Effect on Coefficients",
            "When to Prefer"
          ],
          "rows": [
            [
              "OLS (`LinearRegression`)",
              "$\\sum (y_i - \\hat{y}_i)^2$",
              "Unconstrained; unstable weights under collinearity",
              "Low-dim, clean linear relation"
            ],
            [
              "Ridge (`L2` Penalty)",
              "$\\text{MSE} + \\alpha \\sum \\beta_j^2$",
              "Circular constraint shrinks weights smoothly toward 0 (never exact 0)",
              "Stabilizes correlated predictors (multicollinearity); keeps all features"
            ],
            [
              "Lasso (`L1` Penalty)",
              "$\\text{MSE} + \\alpha \\sum |\\beta_j|$",
              "Diamond corners on axes force weak/noisy $\\beta_j$ to **exact 0**",
              "High-dim automatic sparse feature selection"
            ]
          ]
        },
        "code": "from sklearn.linear_model import Ridge, Lasso\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.metrics import mean_absolute_error, r2_score\n\nsc = StandardScaler()\nX_tr_sc = sc.fit_transform(X_train)   # Fit on TRAIN ONLY!\nX_val_sc = sc.transform(X_val)        # Transform val/test with train stats!\nfor a in [0.001, 0.01, 0.1]:\n    m = Ridge(alpha=a).fit(X_tr_sc, y_train)\n    pred = m.predict(X_val_sc)\n    print(a, \"MAE:\", round(mean_absolute_error(y_val, pred), 3), \"R2:\", round(r2_score(y_val, pred), 3))"
      }
    ]
  },
  {
    "id": "W03",
    "stage": "STAGE I · DATA & REGRESSION",
    "code": "W03",
    "titleEn": "Data Types, Univariate & Bivariate Statistics, Association Rules & Preprocessing",
    "titleZh": "数据类型、单/双变量统计（方差/协方差/相关）、关联规则与数据预处理",
    "pdf": "resources/slides/W03_Data_Exploration.pdf",
    "examTag": "Sample Q1 必考",
    "sections": [
      {
        "titleEn": "1. Data Objects, NOIR Attribute Types & Structured Data Characteristics",
        "titleZh": "1. 数据对象、NOIR 四大属性尺度、离散/连续与数据集特征",
        "slide": 8,
        "paragraphs": [
          {
            "en": "Data consists of objects (records/rows/instances) described by attributes (variables/features/columns). Attributes are either Discrete (finite or countably infinite values, e.g., integers, zip codes, counts, binary) or Continuous (real-valued floating-point numbers, e.g., temperature, height, weight). Asymmetric nominal/binary attributes treat ONLY presence (non-zero `1`) as meaningful (e.g., student attendance or market-basket items; `0-0` mutual absence is ignored).",
            "zh": "数据由对象（行/样本）与属性（列/特征）组成。按取值连续性分为**离散属性（Discrete）**（有限或可数，如计数、邮编、0/1）与**连续属性（Continuous）**（实数，如温度、身高、价格）。**非对称二元属性（Asymmetric Binary/Nominal）**只把“出现（非零 `1`）”视作有意义（如课堂出勤、购物篮商品，两人同时没买某商品 `0-0` 不算相似）。"
          },
          {
            "en": "Three Dataset Types: Record (Data Matrix $m \\times n$, Document term-frequency vectors, Transaction market-basket data), Graph (Webpages, social networks, molecules), and Ordered (Spatial, Temporal, Sequential, Genetic). Four Important Characteristics of Structured Data: (1) Data Quality (noise/outliers, missing values, duplicates), (2) Dimensionality (Curse of Dimensionality), (3) Sparsity (<1% non-zero entries; only presence counts), and (4) Resolution (patterns depend on observation scale).",
            "zh": "三大数据集类型：**记录型 Record**（数据矩阵、文档词频向量、交易购物篮）、**图数据 Graph**（网页、社交网络、分子结构）、**有序数据 Ordered**（时空、时间序列、基因序列）。结构化数据四大特征：① 数据质量（噪声/异常值、缺失值、重复值）；② 维度（维度灾难）；③ 稀疏性（非零值常不足 1%，仅关注出现）；④ 分辨率（规律随观察尺度变化）。"
          }
        ],
        "table": {
          "headers": [
            "Attribute Type / 尺度",
            "Allowed Properties / 允许性质",
            "Center / 中心度量",
            "Examples & Rule / 实例与判断口诀"
          ],
          "rows": [
            [
              "**Nominal** 名义/定类",
              "Distinctness ($=, \\neq$)",
              "Mode 众数",
              "ID, eye color, zip code, room type — distinguishes labels only"
            ],
            [
              "**Ordinal** 序数/定序",
              "Distinctness + Order ($<, >$)",
              "Median 中位数",
              "Ratings 1–5, grades, `{tall, medium, short}` — ranks order only"
            ],
            [
              "**Interval** 区间/定距",
              "Order + Addition/Diff ($+, -$)",
              "Mean / SD",
              "Calendar dates, °C/°F temp — differences meaningful, ratios NOT ($20^\\circ\\text{C} \\neq 2\\times 10^\\circ\\text{C}$!)"
            ],
            [
              "**Ratio** 比率/定比",
              "All 4 (+ Multiplication $\\times, /$)",
              "All (Mean/GeoMean)",
              "Kelvin temp, length, price, age, counts — **true zero**; ratios valid!"
            ]
          ]
        }
      },
      {
        "titleEn": "2. Univariate Descriptive Statistics (Center, Dispersion, Shape & IQR Outliers)",
        "titleZh": "2. 单变量描述统计（集中趋势、方差/标准差、偏度峰度与 IQR 异常值）",
        "slide": 24,
        "paragraphs": [
          {
            "en": "Single-variable (Univariate) numerical statistics summarize three dimensions: (1) Central Tendency: Mean $\\bar{x} = \\frac{1}{n}\\sum x_i$, Median ($Q_2 = P_{50}$, robust to outliers), Mode (most frequent, works for categorical too), Min/Max/Percentiles/Quartiles ($Q_1 = P_{25}, Q_3 = P_{75}$); (2) Dispersion / Variability: Range $= \\max - \\min$, Interquartile Range $\\text{IQR} = Q_3 - Q_1$ (middle 50%, outlier-resistant), Population Variance $\\sigma^2$ (divide by $N$) vs. Sample Variance $s^2$ (divide by $n-1$, Bessel's correction), and Standard Deviation $\\sigma, s$; (3) Distribution Shape: Skewness (asymmetry: $0$ symmetric, $>0$ right-skewed with $\\text{Mean} > \\text{Median}$, $<0$ left-skewed with $\\text{Mean} < \\text{Median}$) and Kurtosis (tailedness / extreme-value propensity).",
            "zh": "单变量数值统计从三个维度刻画数据：**① 集中趋势**：均值 $\\bar{x}$、中位数 Median（即第 50 百分位 $Q_2$，抗异常值）、众数 Mode（唯一适用于定类变量）、最大/最小值与四分位数（$Q_1=P_{25},\\; Q_3=P_{75}$）；**② 离散程度**：极差 $\\text{Range}=\\max-\\min$、四分位距 $\\text{IQR}=Q_3-Q_1$（覆盖中间 50%、抗异常值）、**总体方差/标准差（除 $N$）**与**样本方差/标准差（除 $n-1$）**；**③ 分布形态**：偏度 Skewness（$0$ 对称，$>0$ 右偏长右尾如房价且 $\\text{Mean}>\\text{Median}$，$<0$ 左偏则 $\\text{Mean}<\\text{Median}$）与峰度 Kurtosis（衡量尾部厚重度与极端值风险）。"
          }
        ],
        "formula": "$$\\begin{aligned}\n\\sigma^2 &= \\frac{1}{N}\\sum_{i=1}^{N}(x_i - \\mu)^2, & s^2 &= \\frac{1}{n-1}\\sum_{i=1}^{n}(x_i - \\bar{x})^2 \\\\\n\\text{IQR} &= Q_3 - Q_1, & \\text{Outlier} &\\notin \\big[Q_1 - 1.5\\,\\text{IQR},\\; Q_3 + 1.5\\,\\text{IQR}\\big]\n\\end{aligned}$$",
        "code": "# Sample Final Q1 Exact Pattern: Missing + IQR Outliers\nmissing_churn = df['Churn'].isna().sum()\nq1, q3 = df['LastTransaction'].quantile([0.25, 0.75])\niqr = round(q3 - q1, 2)\noutliers = df[(df['LastTransaction'] < q1 - 1.5*iqr) | (df['LastTransaction'] > q3 + 1.5*iqr)]\nprint(f\"Missing Churn: {missing_churn}, IQR: {iqr:.2f}, Outliers: {len(outliers)}\")",
        "worked": {
          "titleZh": "IQR 四分位距异常值检测手算",
          "titleEn": "IQR Outlier Detection Hand-Calc",
          "givenZh": "已升序排列数据 $[2,\\; 4,\\; 5,\\; 6,\\; 8,\\; 9,\\; 25]$（样本量 $n = 7$）。",
          "givenEn": "Sorted observations $[2,\\; 4,\\; 5,\\; 6,\\; 8,\\; 9,\\; 25]$ ($n = 7$).",
          "steps": [
            {
              "zh": "找中位数 $Q_2$ 并拆分为前半与后半",
              "en": "Find Median $Q_2$ and split into lower/upper halves",
              "math": "$$Q_2 = \\text{Median} = 6, \\qquad \\text{前半 } [2, 4, 5], \\qquad \\text{后半 } [8, 9, 25]$$"
            },
            {
              "zh": "分别取前后半中位数得 $Q_1, Q_3$，再算四分位距 $\\text{IQR}$",
              "en": "Compute quartiles $Q_1, Q_3$ and IQR",
              "math": "$$Q_1 = 4, \\qquad Q_3 = 9, \\qquad \\text{IQR} = Q_3 - Q_1 = 9 - 4 = 5$$"
            },
            {
              "zh": "代入 Tukey 1.5 倍法则算正常上下界（Fence）",
              "en": "Compute Tukey 1.5×IQR lower & upper fences",
              "math": "$$\\begin{aligned}\\text{Lower Fence} &= Q_1 - 1.5\\,\\text{IQR} = 4 - 1.5(5) = -3.5 \\\\ \\text{Upper Fence} &= Q_3 + 1.5\\,\\text{IQR} = 9 + 1.5(5) = 16.5\\end{aligned}$$"
            }
          ],
          "resultZh": "正常区间为 $[-3.5,\\; 16.5]$；由于 $25 > 16.5$，判定 **25 为异常值（Outlier）**！",
          "resultEn": "Normal range is $[-3.5,\\; 16.5]$; since $25 > 16.5$, **$25$ is flagged as an outlier**!"
        }
      },
      {
        "titleEn": "3. Bivariate Association: Covariance, Pearson Correlation & Causality",
        "titleZh": "3. 双变量关联统计：协方差（总体/样本）、皮尔逊相关系数与因果辨析",
        "slide": 29,
        "paragraphs": [
          {
            "en": "Covariance measures the direction of linear association between two continuous variables $X$ and $Y$: positive Covariance means $X$ and $Y$ move together; negative means they move oppositely. Population Covariance (`COVARIANCE.P`) divides by $N$, while Sample Covariance (`COVARIANCE.S`) divides by $n-1$. Limitation: Covariance depends heavily on variable scale/units (changing dollars to cents multiplies Covariance by $100$!), making it impossible to judge strength across different pairs.",
            "zh": "**协方差（Covariance）**度量两个连续变量 $X, Y$ 的线性协同变化方向：$>0$ 同增同减，$<0$ 此消彼长。总体协方差（Excel `COVARIANCE.P`）除以 $N$，样本协方差（`COVARIANCE.S`）除以 $n-1$。**致命缺陷**：协方差受变量量纲/单位影响（把美元换成美分，协方差直接放大 100 倍！），因此不能用来横向比较关联强弱。"
          },
          {
            "en": "Pearson Correlation $r_{XY} = \\frac{\\text{Cov}_S(X,Y)}{s_X s_Y} \\in [-1, +1]$ divides Covariance by the product of standard deviations, making it completely scale-invariant (dimensionless): $|r| \\to 1$ indicates strong linear relationship; $r = 0$ means no linear relationship. Critical caveats: (1) Correlation captures ONLY linear relationships (e.g., $Y = X^2$ on symmetric $X$ yields $r = 0$ despite perfect quadratic dependence!); (2) Correlation $\\neq$ Causality (classroom example: bank branches vs. deposits are correlated due to city size; establishing causality requires randomized experiments / A/B tests or quasi-experiments!).",
            "zh": "**皮尔逊相关系数（Pearson Correlation）**将协方差除以 $s_X s_Y$ 归一化到 $[-1, +1]$，彻底消除量纲影响：$|r|\\to 1$ 表示强线性相关，$r=0$ 表示无线性相关。**两大必考警示**：① $r$ 只捕捉**线性**关系（例如 $Y=X^2$ 在对称区间上相关系数为 0，尽管二者完全函数确定！）；② **相关不等于因果**（课堂例子：银行网点数与存款额高度相关，背后其实是城市人口规模驱动；验证因果必须借助随机实验/A/B 测试或准实验）。"
          }
        ],
        "formula": "$$\\begin{aligned}\n\\text{Cov}_P(X,Y) &= \\frac{1}{N}\\sum_{i=1}^{N}(x_i-\\mu_X)(y_i-\\mu_Y) \\\\\n\\text{Cov}_S(X,Y) &= \\frac{1}{n-1}\\sum_{i=1}^{n}(x_i-\\bar{x})(y_i-\\bar{y}) \\\\\nr_{XY} &= \\frac{\\text{Cov}_S(X,Y)}{s_X\\,s_Y} \\in [-1,\\; +1]\n\\end{aligned}$$",
        "pitfall": "考试看到算方差或协方差时，务必确认是<b>样本（Sample，除 $n-1$）</b>还是<b>总体（Population，除 $N$）</b>！另外 `df.cov()` 和 `df.corr()` 在 Pandas 中默认都是样本公式（`ddof=1`）。",
        "worked": {
          "titleZh": "手把手 5 步算样本标准差、协方差与皮尔逊相关系数",
          "titleEn": "5-Step Hand-Calc: Sample SD, Covariance & Pearson r",
          "givenZh": "3 组观测样本 $(x, y) = (1, 2),\\; (2, 5),\\; (3, 8)$（样本量 $n = 3$，样本分母 $n - 1 = 2$）。",
          "givenEn": "3 paired observations $(x, y) = (1, 2),\\; (2, 5),\\; (3, 8)$ ($n = 3$, sample denominator $n - 1 = 2$).",
          "steps": [
            {
              "zh": "求均值 $\\bar{x},\\; \\bar{y}$",
              "en": "Compute sample means",
              "math": "$$\\bar{x} = \\frac{1 + 2 + 3}{3} = 2, \\qquad \\bar{y} = \\frac{2 + 5 + 8}{3} = 5$$"
            },
            {
              "zh": "算每个点相对均值的离差（Deviations）",
              "en": "Compute deviations from the mean",
              "math": "$$x - \\bar{x} = [-1,\\; 0,\\; +1], \\qquad y - \\bar{y} = [-3,\\; 0,\\; +3]$$"
            },
            {
              "zh": "算样本标准差 $s_X,\\; s_Y$（注意样本除以 $n - 1 = 2$）",
              "en": "Compute sample standard deviations (divide by $n - 1 = 2$)",
              "math": "$$\\begin{aligned}\ns_X &= \\sqrt{\\frac{(-1)^2 + 0^2 + 1^2}{2}} = \\sqrt{1} = 1 \\\\\ns_Y &= \\sqrt{\\frac{(-3)^2 + 0^2 + 3^2}{2}} = \\sqrt{9} = 3\n\\end{aligned}$$"
            },
            {
              "zh": "算样本协方差 $\\text{Cov}_S(X, Y)$（离差两两相乘求和再除 $n - 1$）",
              "en": "Compute sample covariance",
              "math": "$$\\text{Cov}_S(X, Y) = \\frac{(-1)(-3) + (0)(0) + (1)(3)}{3 - 1} = \\frac{3 + 0 + 3}{2} = 3$$"
            },
            {
              "zh": "算皮尔逊相关系数 $r_{XY}$（除以 $s_X s_Y$ 消除量纲）",
              "en": "Compute scale-invariant Pearson correlation $r$",
              "math": "$$r_{XY} = \\frac{\\text{Cov}_S(X, Y)}{s_X \\cdot s_Y} = \\frac{3}{1 \\times 3} = +1.0$$"
            }
          ],
          "resultZh": "$s_X = 1,\\; s_Y = 3,\\; \\text{Cov}_S = 3,\\; r = \\mathbf{+1.0}$（三点严格落在直线 $y = 3x - 1$ 上，完全正线性相关！）。",
          "resultEn": "$s_X = 1,\\; s_Y = 3,\\; \\text{Cov}_S = 3,\\; r = \\mathbf{+1.0}$ (perfect positive linear fit along $y = 3x - 1$!)."
        }
      },
      {
        "titleEn": "4. Association Rule Mining (Market-Basket): Support, Confidence & Lift",
        "titleZh": "4. 关联规则挖掘（购物篮 Market-Basket 示例、支持度/置信度/提升度）",
        "slide": 36,
        "paragraphs": [
          {
            "en": "Given transaction database $T$, an Association Rule $X \\to Y$ ($X \\cap Y = \\emptyset$) expresses strong co-occurrence (NOT causality!) across shopping baskets for product placement, bundling, and cross-selling. An itemset meeting `minsup` is a Frequent Itemset; a valid rule must meet both `minsup` and `minconf` (high confidence with tiny support may occur purely by chance). Apriori downward-closure principle: every subset of a frequent itemset is frequent, so if $\\{A\\}$ is infrequent, immediately prune all supersets containing $A$.",
            "zh": "关联规则挖掘（Association Rule Mining）从交易数据库（超市收银小票，每行 TID 代表一个**购物篮 Market-Basket**）中发现共现规则 $X \\to Y$（$X$ 前件、$Y$ 后件且不相交，**仅表共现非因果**），用于货架陈列、捆绑销售与交叉推荐。满足 `minsup` 的叫频繁项集，有效规则须同时达标 `minsup` 与 `minconf`。**Apriori 先验原理**：频繁项集的所有子集必频繁，因此若某单项不频繁，可直接剪掉所有包含它的超集。"
          }
        ],
        "formula": "$$\\begin{aligned}\ns(X\\to Y) &= \\frac{\\sigma(X\\cup Y)}{|T|}, & c(X\\to Y) &= \\frac{\\sigma(X\\cup Y)}{\\sigma(X)} = P(Y\\mid X) \\\\\n\\text{Lift}(X\\to Y) &= \\frac{c(X\\to Y)}{s(Y)} = \\frac{s(X\\cup Y)}{s(X)\\,s(Y)}\n\\end{aligned}$$",
        "table": {
          "headers": [
            "Metric / Threshold",
            "Why Needed",
            "Interpretation"
          ],
          "rows": [
            [
              "`Support` / `minsup`",
              "Filters out rare coincidences that are statistically or commercially insignificant",
              "Fraction of ALL baskets containing both X and Y ($\\ge$ `minsup`)"
            ],
            [
              "`Confidence` / `minconf`",
              "Measures reliability of predicting Y given X is in the basket",
              "Conditional probability $P(Y \\mid X) = \\sigma(X\\cup Y)/\\sigma(X)$ ($\\ge$ `minconf`)"
            ],
            [
              "`Lift`",
              "Detects misleading high-confidence rules when Y itself is already super popular",
              "Lift > 1 positive (complementary); Lift = 1 independent; Lift < 1 negative (substitution)"
            ]
          ]
        },
        "pitfall": "<b>置信度陷阱原例（Slide 46–48 · Tea → Coffee）</b>：100 位顾客里有 90 人本来就买咖啡（$s(\\text{Coffee})=90\\%$）；买茶的 20 人里有 15 人买咖啡，故 $c(\\text{Tea}\\to\\text{Coffee}) = 15/20 = 75\\%$。看似很高，实则低于路人平均 90%！算提升度 $\\text{Lift} = 0.75 / 0.90 = 0.833 < 1$，说明买茶与买咖啡反而是**负相关（替代效应）**！",
        "worked": {
          "titleZh": "购物篮关联规则 PPT 原例手算（Slide 36 & 40）",
          "titleEn": "Market-Basket Association Rule Hand-Calc (Slide 36 & 40)",
          "givenZh": "共 $N = 5$ 笔购物篮：`TID 1` {Bread, Milk}；`TID 2` {Bread, Diaper, Beer, Eggs}；`TID 3` {Milk, Diaper, Beer, Coke}；`TID 4` {Bread, Milk, Diaper, Beer}；`TID 5` {Bread, Milk, Diaper, Coke}。评估规则 **`{Milk, Diaper} → {Beer}`**。",
          "givenEn": "$N = 5$ baskets: `TID 1` {Bread, Milk}; `TID 2` {Bread, Diaper, Beer, Eggs}; `TID 3` {Milk, Diaper, Beer, Coke}; `TID 4` {Bread, Milk, Diaper, Beer}; `TID 5` {Bread, Milk, Diaper, Coke}. Evaluate **`{Milk, Diaper} → {Beer}`**.",
          "steps": [
            {
              "zh": "逐单清点支持度计数 $\\sigma$（Support Count）",
              "en": "Count basket occurrences $\\sigma$",
              "math": "$$\\begin{aligned}\\sigma(\\{\\text{Milk, Diaper, Beer}\\}) &= 2 \\quad (\\text{TID 3, 4}) \\\\ \\sigma(\\{\\text{Milk, Diaper}\\}) &= 3 \\quad (\\text{TID 3, 4, 5}) \\\\ \\sigma(\\{\\text{Beer}\\}) &= 3 \\quad (\\text{TID 2, 3, 4})\\end{aligned}$$"
            },
            {
              "zh": "计算支持度 Support（三者同时出现的交易占比）",
              "en": "Compute Support",
              "math": "$$s(\\{\\text{M, D}\\} \\to \\{\\text{Beer}\\}) = \\frac{\\sigma(\\{\\text{M, D, B}\\})}{N} = \\frac{2}{5} = 0.40\\;(40\\%)$$"
            },
            {
              "zh": "计算置信度 Confidence（买了左边的篮子里，同时买右边的比例）",
              "en": "Compute Confidence",
              "math": "$$c(\\{\\text{M, D}\\} \\to \\{\\text{Beer}\\}) = \\frac{\\sigma(\\{\\text{M, D, B}\\})}{\\sigma(\\{\\text{M, D}\\})} = \\frac{2}{3} \\approx 0.67\\;(67\\%)$$"
            },
            {
              "zh": "计算提升度 Lift（对照右边商品本身的自然购买率 $s(\\text{Beer}) = 3/5 = 0.60$）",
              "en": "Compute Lift against baseline $s(\\text{Beer}) = 3/5 = 0.60$",
              "math": "$$\\text{Lift} = \\frac{c(\\{\\text{M, D}\\} \\to \\{\\text{Beer}\\})}{s(\\{\\text{Beer}\\})} = \\frac{2/3}{3/5} = \\frac{10}{9} \\approx 1.11$$"
            }
          ],
          "resultZh": "Support $= 0.40$，Confidence $\\approx 0.67$，**Lift $= 1.11 > 1$**（说明买牛奶+尿布确实正向拉动啤酒购买，属互补正相关！）。",
          "resultEn": "Support $= 0.40$, Confidence $\\approx 0.67$, **Lift $= 1.11 > 1$** (genuine positive complementary association!)."
        }
      },
      {
        "titleEn": "5. Data Preprocessing Operations & Multivariate Visualization Toolkit",
        "titleZh": "5. 数据预处理五大操作（聚合/抽样/冗余/构建）与可视化工具箱",
        "slide": 51,
        "paragraphs": [
          {
            "en": "Five Core Preprocessing Operations: (1) Aggregation: combines two or more attributes/objects (e.g., monthly → yearly precipitation) for data reduction, scale change, and lower variance / more stable behavior; (2) Sampling: must be representative — Simple Random Sampling (with or without replacement) vs. Stratified Sampling (preserves exact class proportions across partitions, crucial for imbalanced data!); (3) Dimensionality Reduction (PCA, SVD); (4) Feature Subset Selection: removes Redundant features (duplicate information, e.g., purchase price + sales tax) and Irrelevant features (unrelated to target, e.g., student ID); (5) Feature Creation: Feature Extraction, Feature Construction (e.g., $\\text{density} = \\text{mass}/\\text{volume}$), and Space Mapping (e.g., Fourier/wavelet transform).",
            "zh": "数据预处理五大核心操作：① **聚合（Aggregation）**：把多条记录/属性合并（如月降雨汇总成月均/年均），既降维又显著降低方差、平滑噪声；② **抽样（Sampling）**：要求样本具有代表性，分简单随机抽样（有放回/无放回）与**分层抽样（Stratified Sampling）**（严格保持各类别比例，类别不平衡时必用）；③ **降维**（PCA/SVD）；④ **特征子集选择**：剔除**冗余特征（Redundant**，如含税价与税额重复信息）和**无关特征（Irrelevant**，如学号）；⑤ **特征构建（Feature Creation）**：特征提取、构造新变量（如密度=质量/体积）与空间映射（傅里叶/小波变换）。"
          },
          {
            "en": "Missing Value Remedies: Delete rows (`dropna(subset=[\"Churn\"])`) when missing percentage is tiny (<5%) OR when the target label $y$ is missing (never fabricate target labels!). Impute feature columns using Mode (categorical), Mean (symmetric numeric), or Median / `KNNImputer` (skewed numeric with outliers).",
            "zh": "缺失值处理铁律：当缺失比例极小（$<5\\%$）或**目标列 $y$ 缺失**时必须删行（绝不能编造目标标签）；特征列缺失则分类用**众数 Mode**、对称数值用**均值 Mean**、偏态/含异常值数值用**中位数 Median** 或 `KNNImputer`。"
          },
          {
            "en": "Visualization Toolkit: 1D & 2D Histograms (distribution shape depends on bin count); Tukey Box Plots (10th/25th/50th/75th/90th percentiles, IQR box & outliers across groups); Scatter Plot Arrays (pairwise 2D trends); Parallel Coordinates (high-dimensional vertical parallel axes—axis ordering matters, separated classes form bundled ribbons); Star Plots & Chernoff Faces.",
            "zh": "可视化全套工具箱：**1D/2D 直方图**（分布形态受分箱数 bin count 影响）；**Tukey 箱线图**（展示 10/25/50/75/90 百分位与异常点，适合跨组对比）；**散点图矩阵**（两两关系）；**平行坐标图（Parallel Coordinates）**（高维特征并排竖轴展示，注意坐标轴排列顺序会影响可读性，可分类会聚成束）；**星形图（Star Plots）与切尔诺夫脸谱图（Chernoff Faces）**。"
          }
        ]
      }
    ]
  },
  {
    "id": "W04",
    "stage": "STAGE II · FEATURES & UNSUPERVISED",
    "code": "W04",
    "titleEn": "Feature Engineering, Impurity Measures (Gini/Entropy) & PCA",
    "titleZh": "特征工程、节点纯度度量（Gini/熵）、特征选择与主成分分析（PCA）",
    "pdf": "resources/slides/W04_Feature_Engineering.pdf",
    "examTag": "高频手算+代码",
    "sections": [
      {
        "titleEn": "1. Feature Engineering, Curse of Dimensionality & Filter vs. Wrapper",
        "titleZh": "1. 特征工程五大度量家族、维度灾难与 Filter vs Wrapper 对比",
        "slide": 12,
        "paragraphs": [
          {
            "en": "Feature Engineering selects or constructs the most representative features for a business task, balancing information richness, storage space, and compute time while mitigating redundant features and the Curse of Dimensionality (data sparsity and distance dilution). Feature goodness is evaluated via five measure families: Information, Distance, Dependence, Consistency, and Accuracy.",
            "zh": "特征工程在信息量、存储与算力间权衡，消除冗余特征与**维度灾难（Curse of Dimensionality**——高维下数据极度稀疏、点间距离失效且严重过拟合）。评估特征好坏有五大度量家族：信息（Information）、距离（Distance）、相关性（Dependence）、一致性（Consistency）与准确率（Accuracy）。"
          }
        ],
        "table": {
          "headers": [
            "Paradigm / 模型",
            "Mechanism / 核心机制",
            "Pros / Cons 优缺点",
            "sklearn Tools"
          ],
          "rows": [
            [
              "**Filter** 过滤式",
              "Scores features independently of any ML model via intrinsic metrics (Gini, Entropy, $\\chi^2$, ANOVA F / $-\\log(p\\text{-value})$)",
              "Fast, scalable, no classifier bias; ignores model-specific feature interactions",
              "`SelectKBest(chi2 / f_classif / f_regression, k=2)`"
            ],
            [
              "**Wrapper** 包裹式",
              "Feeds candidate feature subsets into a predetermined estimator & uses CV accuracy as goodness score",
              "Higher predictive accuracy for chosen model; computationally expensive, overfit risk",
              "`SequentialFeatureSelector` (forward/backward), `RFE`"
            ],
            [
              "**Embedded** 嵌入式",
              "Performs selection automatically inside model training",
              "Fast + captures model interactions",
              "`Lasso` (L1), `DecisionTree` / `RandomForest` importances"
            ]
          ]
        },
        "code": "from sklearn.feature_selection import SelectKBest, f_classif, SequentialFeatureSelector, RFE\nsel1 = SelectKBest(f_classif, k=2).fit(X_tr, y_tr)\nprint(X_tr.columns[sel1.get_support()])\nsfs = SequentialFeatureSelector(knn, n_features_to_select=2, direction='forward', cv=5).fit(X_tr, y_tr)\nrfe = RFE(estimator=dt, n_features_to_select=3).fit(X_tr, y_tr)"
      },
      {
        "titleEn": "2. Node Impurity Measures: Gini Index vs. Entropy (Official PPT Slides & Steps)",
        "titleZh": "2. 节点不纯度度量：Gini 指数 vs. 信息熵与信息增益（PPT 原图+手算）",
        "slide": 38,
        "paragraphs": [
          {
            "en": "Greedy tree splitting chooses the feature test that produces the purest child partitions. **Gini Index** (CART / SLIQ / SPRINT): $0.0$ = completely pure node; max $= 1 - 1/n_c$ ($0.50$ for a balanced 2-class node) — pick the split with the **lowest** weighted $\\text{Gini}_{\\text{split}}$. **Entropy & Information Gain** (ID3 / C4.5): $0.0$ = pure; max $= \\log_2 n_c$ ($1.0$ bit for balanced 2-class) — pick the split with the **highest** Information Gain.",
            "zh": "决策树每次分裂都会挑选「让子节点最纯净」的特征条件。**Gini 指数（CART / SLIQ / SPRINT 使用）**：纯节点为 `0`，二分类 50/50 最杂乱为 `0.5`——选加权 $\\text{Gini}_{\\text{split}}$ **最小**的分裂。**信息熵与信息增益（ID3 / C4.5 使用）**：纯节点为 `0`，二分类 50/50 最大为 `1 bit`——选 **Information Gain 最大**的分裂。下面三道例题**全部直接取自老师 W04 原版 PPT（附原图截图）**："
          }
        ],
        "formula": "$$\\begin{aligned}\n\\text{Gini}(t) &= 1 - \\sum_j p(j\\mid t)^2, & \\text{Gini}_{\\text{split}} &= \\sum_{i=1}^k \\frac{n_i}{n}\\text{Gini}(t_i) \\\\\nH(t) &= -\\sum_j p(j\\mid t)\\log_2 p(j\\mid t), & \\text{Gain} &= H(p) - \\sum_{i=1}^k \\frac{n_i}{n}H(t_i)\n\\end{aligned}$$",
        "pitfall": "对照 PPT 原图记住口诀：**一列 = 一个节点**（如 `N1` 列合计 $5+1=6$，`Set 1` 列合计 $50+10=60$）；格子里数字除以本列合计就是概率 $p(j\\mid t)$；最后千万别忘乘以每个子节点的样本权重 $n_i/n$！",
        "worked": [
          {
            "titleZh": "PPT Slide 38 原题：二元分裂计算 Gini 指数（B? Yes / No）",
            "titleEn": "Official Slide 38: Binary Split Gini Index (B? Yes / No)",
            "img": "resources/slide_imgs/w04_p38_gini_binary.png",
            "imgCaption": "W04 官方 PPT 第 38 页原图：父节点 Parent (C1=7, C2=5) 按 B? 拆成 Node N1 与 Node N2",
            "imgSlide": 38,
            "givenZh": "直接看上方 PPT 原图：右边 `Parent` 表有 **12 条样本**（C1=7，C2=5）；按条件 `B?` 拆成 `Node N1`（`Yes`，C1=5、C2=1，共 6 条）和 `Node N2`（`No`，C1=2、C2=4，共 6 条）。",
            "givenEn": "From Slide 38 above: `Parent` has **12 records** (C1=7, C2=5), split by `B?` into `Node N1` (`Yes`: C1=5, C2=1; $n_1=6$) and `Node N2` (`No`: C1=2, C2=4; $n_2=6$).",
            "steps": [
              {
                "zh": "算分裂前父节点 `Parent` 的 Gini（总计 $7+5=12$ 条）",
                "en": "Compute Parent Gini (7/12 vs 5/12)",
                "math": "$$\\text{Gini}(\\text{Parent}) = 1 - \\left(\\frac{7}{12}\\right)^2 - \\left(\\frac{5}{12}\\right)^2 = 1 - \\frac{49+25}{144} = 0.486$$"
              },
              {
                "zh": "分别算左子节点 `N1`（总计 $5+1=6$ 条）与右子节点 `N2`（总计 $2+4=6$ 条）的 Gini",
                "en": "Compute child Gini for N1 (n1=6) and N2 (n2=6)",
                "math": "$$\\begin{aligned}\\text{Gini}(N_1) &= 1 - \\left(\\frac{5}{6}\\right)^2 - \\left(\\frac{1}{6}\\right)^2 = 0.278 \\\\ \\text{Gini}(N_2) &= 1 - \\left(\\frac{2}{6}\\right)^2 - \\left(\\frac{4}{6}\\right)^2 = 0.444\\end{aligned}$$"
              },
              {
                "zh": "按各子节点占父节点样本比例（$6/12$ 和 $6/12$）加权平均，得 `Gini(Children)`",
                "en": "Weight each child by its sample share (6/12 and 6/12)",
                "math": "$$\\text{Gini}(\\text{Children}) = \\frac{6}{12} \\times 0.278 + \\frac{6}{12} \\times 0.444 = 0.361$$"
              }
            ],
            "resultZh": "分裂后加权 Gini 从 $0.486$ 降到 **$0.361$**（和上方 PPT 原图结果完全一致；CART 选加权 Gini **最小**的分裂）。",
            "resultEn": "Weighted Gini drops from $0.486$ to **$0.361$** (matches Slide 38 exactly; CART picks the **lowest** weighted Gini)."
          },
          {
            "titleZh": "PPT Slide 44 课堂 Quiz 原题：Iris 按花萼长度一刀切出 Set 1 / Set 2",
            "titleEn": "Official Slide 44 In-Class Quiz: Iris Sepal Length Split (Set 1 vs Set 2)",
            "img": "resources/slide_imgs/w04_p44_gini_quiz.png",
            "imgCaption": "W04 官方 PPT 第 44 页原图：散点图绿色横线直接把 150 朵鸢尾花切成 Set 1 与 Set 2",
            "imgSlide": 44,
            "givenZh": "看上方散点图与右侧原表：水平切线把 150 朵花分成下方的 **`Set 1`**（Setosa=50、Non-Setosa=10，共 $n_1=60$）和上方的 **`Set 2`**（Setosa=0、Non-Setosa=90，共 $n_2=90$）。",
            "givenEn": "From Slide 44 above: the horizontal cut splits 150 Iris records into `Set 1` (Setosa=50, Non-Setosa=10; $n_1=60$) and `Set 2` (Setosa=0, Non-Setosa=90; $n_2=90$).",
            "steps": [
              {
                "zh": "算 `Set 1` 的 Gini（本列合计 $50+10=60$ 朵）",
                "en": "Compute Gini(Set 1) with n1 = 60",
                "math": "$$\\text{Gini}(\\text{Set 1}) = 1 - \\left(\\frac{50}{60}\\right)^2 - \\left(\\frac{10}{60}\\right)^2 = 1 - \\frac{25}{36} - \\frac{1}{36} = \\frac{10}{36} \\approx 0.278$$"
              },
              {
                "zh": "算 `Set 2` 的 Gini（本列合计 $0+90=90$ 朵，全是 Non-Setosa 纯节点！）",
                "en": "Compute Gini(Set 2) with n2 = 90 (pure node!)",
                "math": "$$\\text{Gini}(\\text{Set 2}) = 1 - \\left(\\frac{0}{90}\\right)^2 - \\left(\\frac{90}{90}\\right)^2 = 1 - 0 - 1 = 0$$"
              },
              {
                "zh": "按两个集合的样本占比（$60/150$ 与 $90/150$）加权求和",
                "en": "Compute weighted Gini_split",
                "math": "$$\\text{Gini}_{\\text{split}} = \\frac{60}{150} \\times 0.278 + \\frac{90}{150} \\times 0 = \\frac{1}{9} \\approx 0.111$$"
              }
            ],
            "resultZh": "该切分的加权不纯度 **$\\text{Gini}_{\\text{split}} = 0.111$**（`Set 2` 完全纯净拉低了整体不纯度）。",
            "resultEn": "Weighted split impurity **$\\text{Gini}_{\\text{split}} = 0.111$** (`Set 2` is completely pure with Gini = 0)."
          },
          {
            "titleZh": "PPT Slide 41 原题：单节点信息熵 + 用 Slide 38 同款分裂算 Information Gain",
            "titleEn": "Official Slide 41 Entropy + Information Gain on Slide 38 Split",
            "img": "resources/slide_imgs/w04_p41_entropy.png",
            "imgCaption": "W04 官方 PPT 第 41 页原图：单节点 (0,6) / (1,5) / (2,4) 的信息熵计算",
            "imgSlide": 41,
            "givenZh": "上方 Slide 41 已经直接算出了 3 种 6 样本节点的熵：`(0,6) → 0`、`(1,5) → 0.65`、`(2,4) → 0.92`。现在把它们直接套回 Slide 38 的同一分裂：`Parent(C1=7, C2=5)` $\\to$ `N1(5, 1)` 与 `N2(2, 4)`！",
            "givenEn": "Slide 41 above gives single-node entropies for size-6 nodes: `(0,6) -> 0`, `(1,5) -> 0.65`, `(2,4) -> 0.92`. Apply them directly to Slide 38's exact split: `Parent(7,5)` $\\to$ `N1(5,1)` and `N2(2,4)`.",
            "steps": [
              {
                "zh": "算父节点 `Parent(7, 5)` 的信息熵（计算器换底：$\\log_2 x = \\ln x / \\ln 2$）",
                "en": "Compute Parent Entropy (7/12 vs 5/12 using ln x / ln 2)",
                "math": "$$H(\\text{Parent}) = -\\frac{7}{12}\\log_2\\!\\left(\\frac{7}{12}\\right) - \\frac{5}{12}\\log_2\\!\\left(\\frac{5}{12}\\right) = 0.454 + 0.526 = 0.980$$"
              },
              {
                "zh": "直接复用上方 Slide 41 的子节点熵：`N1(5, 1)` 与 `N2(2, 4)`",
                "en": "Read child Entropies directly from Slide 41 above",
                "math": "$$H(N_1) = 0.650, \\qquad H(N_2) = 0.918 \\approx 0.92$$"
              },
              {
                "zh": "父节点熵减去子节点加权平均熵，得信息增益 `GAIN`",
                "en": "Subtract weighted child entropy from Parent entropy",
                "math": "$$\\text{GAIN}_{\\text{split}} = 0.980 - \\left(\\frac{6}{12}\\times 0.650 + \\frac{6}{12}\\times 0.918\\right) = 0.980 - 0.784 = 0.196$$"
              }
            ],
            "resultZh": "信息增益 **$\\text{GAIN}_{\\text{split}} = 0.196$**（ID3 / C4.5 选 **GAIN 最大**的特征；记住 $0\\log_2 0 = 0$）。",
            "resultEn": "Information Gain **$= 0.196$** (ID3 / C4.5 chooses the split with the **highest** GAIN; remember $0\\log_2 0 = 0$)."
          }
        ]
      },
      {
        "titleEn": "3. Feature Selection vs. Feature Reduction & PCA Mathematical Steps",
        "titleZh": "3. 特征选择 vs. 特征降维与 PCA 完整 5 步数学流程",
        "slide": 60,
        "paragraphs": [
          {
            "en": "Feature Selection vs. Feature Reduction: Feature Selection picks a discrete subset of original features (e.g., Forward/Backward Recursive Feature Selection to avoid combinatorial explosion, keeping full interpretability). Feature Reduction maps ALL original $p$ features into a continuous lower-dimensional space ($k \\ll p$) via linear combinations (unsupervised PCA minimizes information/reconstruction loss $\\|X - G^T G X\\|_F^2$; supervised LDA maximizes class discrimination; loses original feature interpretability!).",
            "zh": "**特征选择 vs. 特征降维核心区别**：特征选择是在原列中离散挑选子集（如前向/后向递归选择，保留全部业务可解释性）；特征降维是用**全部原特征的线性组合**映射到低维连续空间（无监督 PCA 最小化投影重构误差 $\\|X-G^TGX\\|_F^2$；有监督 LDA 最大化类间分离度；但降维后的主成分失去原始字段的直观可解释性！）。"
          },
          {
            "en": "PCA Mathematical Steps (5 Steps) & Properties: (1) Standardize/mean-center data matrix $D$ ($m \\times p$ — mandatory so large-scale columns do not dominate!); (2) Compute $p \\times p$ covariance matrix $S = D^T D$ (or correlation matrix); (3) Eigen-decompose $S u_i = \\lambda_i u_i$ into non-negative eigenvalues $\\lambda_1 \\ge \\lambda_2 \\ge \\dots \\ge \\lambda_p$ and orthogonal eigenvectors $U$; (4) Select top $k$ columns $U_{\\text{reduce}}$ (e.g., cumulative $\\text{EVR}_i = \\lambda_i / \\sum \\lambda_m$ reaching 80–95%, Scree elbow, or Kaiser criterion $\\text{Eigenvalue} > 1$); (5) Project $D' = D \\cdot U_{\\text{reduce}}$. Distinct PCs have zero covariance (uncorrelated), ordered by variance captured. For non-linear manifolds, use Kernel PCA.",
            "zh": "**PCA 完整五步计算流程**：① **标准化/中心化**数据矩阵 $D$（必做，防大单位列霸占方差）；② 计算 $p\\times p$ **协方差矩阵 $S$**（或相关矩阵）；③ 特征值分解 $S u_i = \\lambda_i u_i$，按非负特征值降序排列 $\\lambda_1\\ge\\lambda_2\\ge\\dots\\ge\\lambda_p$（特征向量 $u_i$=正交主轴方向，特征值 $\\lambda_i$=该轴捕获的方差）；④ 选取前 $k$ 根主轴 $U_k$（依据累计方差解释率 $\\text{EVR}=\\lambda_i/\\sum\\lambda_m$ 达 80%–95%、碎石图拐点或 **Eigenvalue > 1 准则**）；⑤ 投影变换 $D' = D U_k$。主成分两两协方差为 0；非线性环形结构须改用 **Kernel PCA**。"
          }
        ],
        "formula": "$$\\begin{aligned}\nS u_i &= \\lambda_i u_i \\;(\\lambda_1 \\ge \\lambda_2 \\ge \\dots \\ge \\lambda_p), & D' &= D U_k \\\\\n\\text{Cov}(z_i, z_j) &= 0\\;(i \\neq j), & \\text{EVR}_i &= \\frac{\\lambda_i}{\\sum_{m=1}^{p}\\lambda_m}\n\\end{aligned}$$",
        "code": "from sklearn.preprocessing import StandardScaler\nfrom sklearn.decomposition import PCA\nsc = StandardScaler().fit(X_tr)             # Fit on TRAIN ONLY!\npca = PCA(n_components=3).fit(sc.transform(X_tr))\nZ_tr = pca.transform(sc.transform(X_tr))\nZ_te = pca.transform(sc.transform(X_te))\nprint(\"Cumulative EVR:\", pca.explained_variance_ratio_.cumsum().round(3))"
      }
    ]
  },
  {
    "id": "W05",
    "stage": "STAGE II · FEATURES & UNSUPERVISED",
    "code": "W05",
    "titleEn": "Cluster Analysis: Proximity, K-Means, Hierarchical & DBSCAN",
    "titleZh": "聚类分析：相似性度量、K-Means、层次聚类与 DBSCAN 密度聚类",
    "pdf": "resources/slides/W05_Clustering.pdf",
    "examTag": "算法对比高频",
    "sections": [
      {
        "titleEn": "1. Clustering Families, Proximity Metrics & Mandatory Normalization",
        "titleZh": "1. 聚类三大流派、距离/相似性度量与强制标准化（Homer 原例）",
        "slide": 12,
        "paragraphs": [
          {
            "en": "Cluster Analysis partitions unlabeled objects so intra-cluster distances are minimized (high cohesion) and inter-cluster distances are maximized (high separation), serving both understanding and data summarization. Three major families: Partitional (non-overlapping subsets: K-Means), Hierarchical (nested tree/dendrogram), and Density-based (contiguous high-density regions: DBSCAN).",
            "zh": "聚类在无标签数据中自动分组，目标是**簇内距离最小化（高凝聚度 Cohesion）**且**簇间距离最大化（高分离度 Separation）**，服务于业务理解与数据压缩。三大流派：划分式（Partitional，如 K-Means）、层次式（Hierarchical，树状图）、密度式（Density-based，如 DBSCAN）。"
          },
          {
            "zh": "基于距离的聚类对特征量纲极度敏感：在算欧氏距离前，必须先做 **Z-score**（`StandardScaler`）或 **Min-Max** 标准化，否则大数值列（如年收入）会彻底淹没小数值列（如年龄、持卡数）。其他常用度量：曼哈顿 $L_1$、**余弦相似度 Cosine**（只看方向不看长度，文本 TF-IDF 首选）、**Jaccard 系数**（不对称二元集合首选）。",
            "en": "Distance-based clustering is highly sensitive to feature scale: always apply Z-score (`StandardScaler`) or Min-Max normalization first so large-scale attributes (e.g., Income) do not drown out small-scale ones (Age, Credit Cards). Other proximity metrics: Manhattan ($L_1$), Cosine similarity (direction-only, ideal for text TF-IDF), and Jaccard (ideal for asymmetric binary sets)."
          }
        ],
        "formula": "$$\\begin{aligned}\nd_{L_2}(x,y) &= \\sqrt{\\sum_{i=1}^p (x_i-y_i)^2}, & d_{L_1}(x,y) &= \\sum_{i=1}^p |x_i-y_i| \\\\\n\\text{Cosine}(a,b) &= \\frac{a\\cdot b}{\\|a\\|\\,\\|b\\|}, & \\text{Jaccard}(A,B) &= \\frac{|A\\cap B|}{|A\\cup B|}\n\\end{aligned}$$",
        "worked": {
          "titleZh": "为什么聚类前必须标准化？（课堂 Homer vs. Mr. Burns 原例）",
          "titleEn": "Why Normalization Is Mandatory (Homer vs. Mr. Burns)",
          "givenZh": "Homer：`[年龄 62, 收入 $990,000, 8 张卡]`；Mr. Burns：`[年龄 65, 收入 $1,000,000, 10 张卡]`。",
          "givenEn": "Homer: `[Age 62, Income $990,000, 8 cards]`; Mr. Burns: `[Age 65, Income $1,000,000, 10 cards]`.",
          "steps": [
            {
              "zh": "不标准化直接算原始欧氏距离 $d_{L_2}$",
              "en": "Compute raw unscaled Euclidean distance",
              "math": "$$\\begin{aligned}\nd &= \\sqrt{(65-62)^2 + (1{,}000{,}000 - 990{,}000)^2 + (10-8)^2} \\\\\n  &= \\sqrt{9 + 100{,}000{,}000 + 4} \\approx 10{,}000.00065\n\\end{aligned}$$"
            },
            {
              "zh": "观察三项平方贡献占比",
              "en": "Inspect each feature's share of squared distance",
              "math": "$$\\begin{aligned}\n\\text{收入项} &= 10^8 \\quad (99.999987\\%) \\\\\n\\text{年龄 + 信用卡项} &= 9 + 4 = 13 \\quad (0.000013\\%)\n\\end{aligned}$$"
            }
          ],
          "resultZh": "未标准化时，距离 **99.9999% 由收入决定**，年龄和信用卡数形同虚设！必须先做 Z-score 或 Min-Max 缩放再聚类。",
          "resultEn": "Without scaling, Income dictates **99.9999%** of the distance while Age and Cards vanish—always standardize first!"
        }
      },
      {
        "titleEn": "2. K-Means, K-Means++, 4 Limitations & Bisecting K-Means",
        "titleZh": "2. K-Means 四步算法、K-Means++、四大局限与二分 K-Means",
        "slide": 22,
        "paragraphs": [
          {
            "en": "K-Means Algorithm (4 Steps): (1) Specify $K$ and initialize $K$ centroids (e.g., placing 3 post offices); (2) Assign each point to its closest centroid (Euclidean distance); (3) Recompute each centroid as the cluster mean $m_i = \\frac{1}{|C_i|}\\sum_{x\\in C_i} x$; (4) Repeat Steps 2–3 until assignments stop changing (minimizing $\\text{SSE} = \\sum_i \\sum_{x\\in C_i} \\|x - m_i\\|^2$). Choose $K$ via the Elbow Method.",
            "zh": "**K-Means 标准四步算法（常考步骤默写）**：① 设定 $K$ 并初始化 $K$ 个质心；② **分配（Assign）**：把每个点分给欧氏距离最近的质心；③ **更新（Update）**：将各质心移到簇内所有点的均值处；④ 反复迭代 2–3 步直至簇归属不再变化（目标最小化簇内误差平方和 SSE）。用**手肘法（Elbow Method）**看 SSE 拐点选 $K$。"
          },
          {
            "en": "K-Means++ fixes poor random initialization by choosing the first center $c_1$ randomly, then picking each subsequent center with probability proportional to $D(x)^2$ (squared shortest distance to existing centers), spreading seeds cleanly apart. Four Limitations of K-Means: struggles with (1) differing cluster sizes, (2) differing densities, (3) non-globular/curved shapes, and (4) outliers. Bisecting K-Means starts with 1 cluster and repeatedly splits the cluster with highest SSE via 2-Means until $K$ clusters are reached (more robust to local minima).",
            "zh": "**K-Means++** 按距已有中心最短距离的平方 $D(x)^2$ 概率依次抽选后续中心，避免初始点扎堆陷入次优局部解。**K-Means 四大局限**：难以处理①大小悬殊、②密度不同、③非球形（月牙/细长）、④异常值。**二分 K-Means（Bisecting K-Means）**自顶向下每次选 SSE 最大的簇用 2-Means 一分为二直至得到 $K$ 个簇，对初始化更稳健。"
          }
        ],
        "formula": "$$\\begin{aligned}\n\\text{SSE} &= \\sum_{i=1}^{K}\\sum_{x\\in C_i}\\|x - m_i\\|^2, & m_i &= \\frac{1}{|C_i|}\\sum_{x\\in C_i} x \\\\\n\\text{TSS} &= \\text{SSE} + \\text{SSB}\n\\end{aligned}$$"
      },
      {
        "titleEn": "3. Hierarchical Clustering (Agglomerative vs Divisive) & 5 Linkages",
        "titleZh": "3. 层次聚类（凝聚式 vs 分裂式）与五种簇间距离 Linkage",
        "slide": 45,
        "paragraphs": [
          {
            "en": "Hierarchical Clustering produces nested clusters visualized as a Dendrogram—major strength: NO need to pre-specify $K$ (cut horizontally at any level) and yields natural taxonomies. Two types: Agglomerative (bottom-up: start with $N$ singleton clusters, iteratively merge closest pair and update proximity matrix; $O(N^2)$ cost) vs. Divisive (top-down: start with 1 cluster and split).",
            "zh": "层次聚类生成嵌套**树状图（Dendrogram）**，最大优势是**无需预先指定 $K$**（在树状图任意高度横切即得对应 $K$ 个簇）。分两类：**凝聚式 Agglomerative**（自底向上，从 $N$ 个单点不断合并最近一对并更新距离矩阵，开销 $O(N^2)$）与**分裂式 Divisive**（自顶向下拆分）。"
          }
        ],
        "table": {
          "headers": [
            "Linkage Method (5 Types)",
            "Inter-Cluster Proximity Definition",
            "Best Data Shape & Caveat"
          ],
          "rows": [
            [
              "1. Single Link (`MIN`)",
              "Shortest distance between any pair across two clusters",
              "Best for non-convex/curved shapes (Moons); vulnerable to noise **chaining**"
            ],
            [
              "2. Complete Link (`MAX`)",
              "Longest distance between any pair across two clusters",
              "Compact equal-diameter spheres; resists noise, but tends to split large clusters"
            ],
            [
              "3. Group Average",
              "Average pairwise distance across all pairs in $C_i \\times C_j$",
              "Balanced compromise for general/anisotropic clusters"
            ],
            [
              "4. Centroid Distance",
              "Distance between the two cluster centroids $\\|m_i - m_j\\|$",
              "Fast centroid-based merge (can occasionally cause dendrogram inversions)"
            ],
            [
              "5. Ward's Method",
              "Increase in total within-cluster SSE ($\\Delta\\text{SSE}$) upon merging",
              "Best default for globular/spherical Gaussian clusters (similar to K-Means)"
            ]
          ]
        }
      },
      {
        "titleEn": "4. Density-Based Clustering: DBSCAN",
        "titleZh": "4. DBSCAN 密度聚类（Eps / MinPts 与三类点）",
        "slide": 62,
        "paragraphs": [
          {
            "en": "DBSCAN defines density as the number of points within radius `Eps` ($\\varepsilon$). Three point types: (1) Core Point: has $\\ge \\text{MinPts}$ points within `Eps` (including itself) — interior of a cluster; (2) Border Point: $< \\text{MinPts}$ neighbors itself, but falls inside the `Eps` neighborhood of a Core point; (3) Noise Point (`label = -1`): neither Core nor Border (eliminated as outlier). Strengths: resistant to outliers, finds arbitrary non-globular shapes and differing sizes without pre-fixing $K$. Weakness: struggles when cluster densities vary drastically or in high dimensions.",
            "zh": "DBSCAN 用半径 `Eps`（$\\varepsilon$）内的点数衡量密度，将点分为三类：① **核心点 Core**：半径内含自身 $\\ge\\text{MinPts}$ 个点；② **边界点 Border**：自身邻居不足但落在某核心点邻域内；③ **噪声点 Noise（标签 `-1`）**：非核心非边界，自动识别为离群点。优势：抗噪强、能发现任意非球形与不同大小的簇、无需设 $K$；弱点：密度悬殊或高维空间表现下降。"
          }
        ],
        "code": "from sklearn.cluster import KMeans, BisectingKMeans, AgglomerativeClustering, DBSCAN\n# Always StandardScaler() first!\nkm = KMeans(n_clusters=4, init='k-means++', random_state=42).fit_predict(X_sc)\nhc = AgglomerativeClustering(n_clusters=3, linkage='ward').fit_predict(X_sc)\ndb = DBSCAN(eps=0.5, min_samples=5).fit(X_sc)\nprint(\"Noise count:\", (db.labels_ == -1).sum())"
      }
    ]
  },
  {
    "id": "W07",
    "stage": "STAGE III · SUPERVISED & ENSEMBLES",
    "code": "W07",
    "titleEn": "Classification, Decision Trees, Ensembles, SVM & Imbalanced Data",
    "titleZh": "分类模型、决策树、四大集成学习、SVM 与类别不平衡对策",
    "pdf": "resources/slides/W07_Classification.pdf",
    "examTag": "Sample P3 重中之重",
    "sections": [
      {
        "titleEn": "1. Classification Fundamentals, Hunt's Algorithm & Regression Trees",
        "titleZh": "1. 分类归纳/演绎、Hunt 算法、回归树与决策树优缺点",
        "slide": 16,
        "paragraphs": [
          {
            "en": "Classification learns a mapping from attributes $x$ to discrete class labels $y$ via two phases: Induction (learning model from training set) and Deduction (applying model to test set). Base classifiers include Decision Trees, Rule-based methods, Nearest-Neighbor, Neural Networks, Naïve Bayes, and SVMs.",
            "zh": "分类任务分两阶段：**归纳（Induction）**从训练集学出映射规则，**演绎（Deduction）**将其应用到测试集。常见基分类器包括决策树、规则法、近邻法（KNN）、神经网络、朴素贝叶斯与 SVM。"
          },
          {
            "en": "Hunt's Algorithm (CART, ID3, C4.5, SLIQ, SPRINT): If all records $D_t$ at node $t$ share class $y_t$, label $t$ as a leaf; otherwise split $D_t$ using the best attribute test (minimizing Gini or maximizing Information Gain) and recurse. For continuous targets, a Regression Tree partitions feature space into non-overlapping regions $R_1..R_J$ using MSE and predicts the mean response in each leaf. Pros: fast to train & predict, interpretable when small, no scaling needed, robust to redundant features. Cons: greedy search misses global optimum, ignores feature interactions, and single-attribute axis-parallel staircase boundaries struggle with diagonal linear relations.",
            "zh": "**Hunt 递归建树算法（CART/ID3/C4.5/SLIQ/SPRINT）**：若节点内样本全同属一类则直接标记为叶节点，否则按最佳分裂准则（最小 Gini 或最大信息增益）递归划分。连续目标用**回归树（Regression Tree）**，按 MSE 分裂并在叶节点输出区域均值 $\\bar{y}$。优点：训练预测极快、小树易解释、无需标准化、抗冗余；缺点：贪心局部最优、忽略特征交互、单特征轴平行切分很难拟合斜向边界。"
          }
        ]
      },
      {
        "titleEn": "2. Ensemble Learning: Bagging/RF, Boosting (AdaBoost) & Stacking",
        "titleZh": "2. 集成学习数学原理与 Bagging / RF / AdaBoost / Stacking 全解",
        "slide": 28,
        "paragraphs": [
          {
            "en": "Why Ensembles Work (Slide 28): If 25 independent base classifiers each have error rate $\\varepsilon = 0.35$, majority voting fails only if $\\ge 13$ classifiers err simultaneously: $P(X \\ge 13) = \\sum_{i=13}^{25}\\binom{25}{i}0.35^i 0.65^{25-i} = 0.06$ (error plummets from 35% to 6%!). Base learners must be both better than random ($\\varepsilon < 0.5$) and diverse.",
            "zh": "**集成学习为何有效（Slide 28 原例）**：25 个相互独立、各自错率 35% 的基分类器做多数投票，同时错 13 个以上的概率骤降至仅 **6%**！两大前提：每个基分类器优于随机猜测（$\\varepsilon<0.5$）且彼此具备多样性。"
          }
        ],
        "table": {
          "headers": [
            "Method / 方法",
            "Core Mechanism / 核心机制",
            "Key Formulas & Bias/Variance Effect"
          ],
          "rows": [
            [
              "**Bagging & Random Forest**",
              "Parallel: draw bootstrap samples *with replacement*; train independent deep trees & majority vote. RF adds random `max_features` subset at each split to decorrelate trees.",
              "Reduces **variance** & overfitting; parallelizable; all training instances keep equal sampling weight."
            ],
            [
              "**Boosting (AdaBoost)**",
              "Sequential: start with equal weights $1/N$; each round increases weights on misclassified records & decreases weights on correct ones so next stump focuses on hard cases.",
              "Reduces **bias**; noise-sensitive. Weighted error $\\varepsilon_i = \\sum_{j=1}^N w_j\\delta(C_i(x_j)\\neq y_j)$ (normalized $\\sum w_j=1$, do NOT divide by $N$ again; discard/reset if $\\varepsilon_i>0.5$); vote weight $\\alpha_i = \\frac{1}{2}\\ln\\frac{1-\\varepsilon_i}{\\varepsilon_i}$."
            ],
            [
              "**Stacking (Stacked Generalization)**",
              "Two-Level: Level-1 trains diverse/heterogeneous base models (e.g., Logistic + Tree) via K-fold out-of-fold predictions; Level-2 Meta-Model learns optimal combination weights.",
              "Exploits model heterogeneity; meta-logit $\\text{logit}=\\beta_0+\\beta_1 P_{\\text{LR}}+\\beta_2 P_{\\text{Tree}}$, $P=\\frac{1}{1+e^{-\\text{logit}}}$."
            ]
          ]
        },
        "formula": "$$\\begin{aligned}\n\\alpha_i &= \\frac{1}{2}\\ln\\!\\left(\\frac{1-\\varepsilon_i}{\\varepsilon_i}\\right), & w_j^{(i+1)} &= \\frac{w_j^{(i)}}{Z_i}e^{\\pm\\alpha_i} \\\\\nC^*(x) &= \\arg\\max_y \\sum_i \\alpha_i\\,\\delta(C_i(x)=y)\n\\end{aligned}$$",
        "pitfall": "Stacking 手算题（Slide 52–53）：把一阶段基模型折外预测概率代入二阶段 Meta 逻辑回归算出 `logit`，再过 Sigmoid $\\frac{1}{1+e^{-\\text{logit}}}$ 得最终概率（`logit > 0` 即 $P > 0.5$ 判为类别 1）；AdaBoost 若某轮误差率 $>0.5$ 则弃用并重置权重为 $1/N$！"
      },
      {
        "titleEn": "3. Support Vector Machines (SVM): Hard/Soft Margin & Kernel Trick",
        "titleZh": "3. 支持向量机（SVM）：硬间隔、软间隔松弛变量、核技巧与特性",
        "slide": 60,
        "paragraphs": [
          {
            "en": "Maximum Margin Hyperplane: Finds separating boundary $w\\cdot x + b = 0$ ($+1$ if $w\\cdot x+b \\ge 1$, $-1$ if $\\le -1$) maximizing geometric Margin $= 2/\\|w\\|$ (equivalently minimizing $\\frac{1}{2}\\|w\\|^2$). Support Vectors are data points lying on the margin boundaries—the hyperplane depends EXCLUSIVELY on support vectors (removing non-SVs does not change the boundary!).",
            "zh": "**最大间隔超平面**：在正确分类前提下最大化几何间隔 $2/\\|w\\|$（等价于最小化 $\\frac{1}{2}\\|w\\|^2$）。落在两条间隔边界上的样本叫**支持向量（Support Vectors）**，决策边界**完全由支持向量决定**（删掉其他点边界纹丝不动）。"
          },
          {
            "en": "Soft Margin & Kernel Trick: For non-separable data, introduce slack variables $\\xi_i \\ge 0$ and penalty cost $C$: minimize $\\frac{1}{2}\\|w\\|^2 + C\\sum\\xi_i$ (large $C$ = narrow margin / high variance; small $C$ = wider margin / smoother). For nonlinear boundaries, map into high-D space via Kernel Trick $K(x_i,x_j) = \\phi(x_i)\\cdot\\phi(x_j)$ (e.g., RBF $\\exp(-\\gamma\\|x_i-x_j\\|^2)$). Characteristics: convex optimization guarantees a **global optimum**, strong overfitting control & noise robustness; weaknesses: hard to handle missing values, high training complexity, requires standardization and tuning kernel & $C$.",
            "zh": "**软间隔与核技巧**：面对线性不可分数据，引入松弛变量 $\\xi_i\\ge 0$ 与惩罚参数 $C$（$C$ 越大惩罚越严、间隔越窄越易过拟合；$C$ 越小越宽越平滑）。面对非线性边界，用**核技巧（Kernel Trick）**隐式映射到高维空间（如 RBF 核）。SVM 优势：凸优化保证**全局最优解**、抗过拟合与抗噪强；缺点：难处理缺失值、计算复杂度高、必须先标准化并调核函数与 $C$。"
          }
        ],
        "formula": "$$\\begin{aligned}\n\\min_{w,b,\\xi}\\; &\\frac{1}{2}\\|w\\|^2 + C\\sum_{i=1}^n \\xi_i \\quad \\text{s.t. } y_i(w^T x_i + b) \\ge 1 - \\xi_i,\\;\\xi_i \\ge 0 \\\\\n&K(x_i,x_j) = \\phi(x_i)\\cdot\\phi(x_j)\n\\end{aligned}$$"
      },
      {
        "titleEn": "4. Imbalanced Classification, Cost Matrix & 3 Rebalancing Solutions",
        "titleZh": "4. 类别不平衡、混淆矩阵、代价敏感决策与三大不平衡应对策略",
        "slide": 78,
        "paragraphs": [
          {
            "en": "In skewed tasks (fraud, intrusion, rare defects), Accuracy is severely misleading (predicting \"normal\" on 999/1,000 transactions gives 99.9% Accuracy yet catches 0 fraud!). Evaluate via Confusion Matrix: Precision $= TP/(TP+FP)$, Recall (TPR) $= TP/(TP+FN)$, Specificity $= TN/(TN+FP)$, F1 $= 2PR/(P+R)$, PR-AUC, and Cost Matrix $\\text{Total Cost} = \\sum f(i,j)C(i,j)$. Optimal cost-sensitive rule: predict class $k$ minimizing expected cost $\\sum_i p(i \\mid x) C(i,k)$.",
            "zh": "高度不平衡场景（如千分之一欺诈）中准确率极易误导（全猜正常准确率 99.9% 但召回率为 0！）。须用混淆矩阵看 **Precision（查准）**、**Recall/TPR（查全）**、**Specificity（特异度）**、**F1**、**PR-AUC** 与 **代价矩阵**（课堂 Slide 85：80% 准确率模型总代价 3910 优于 90% 准确率模型的 4255）。最优决策规则：选择期望误分类代价最小的类别！"
          },
          {
            "en": "Three Official Solutions for Imbalanced Data (Slides 88–92): (1) Class-Based Ordering (`RIPPER`) — prioritize if-then rules for the rare positive class; (2) Cost-Sensitive Classification — embed asymmetric FN/FP penalties directly into decision rule/loss; (3) Sampling-Based Approaches (**CRITICAL: apply ONLY to the training set—NEVER rebalance validation/test sets!**): Under-sampling majority (Prototype generation, Prototype selection, `Instance Hardness Threshold` removing hardest instances); Over-sampling minority (Naïve random over-sampling; `SMOTE` synthetic interpolation treating all minority points equally vs. `ADASYN` focusing generation near hard/misclassified boundary points); Combined Cleaning (`SMOTETomek` and `SMOTEENN` clean noisy interpolated points).",
            "zh": "**类别不平衡三大官方对策（Slide 88–92）**：① **稀有类规则优先（RIPPER）**；② **代价敏感分类（Cost-Sensitive）**；③ **重采样法（铁律：严禁对验证集/测试集重采样，只能用于训练集！）**：欠采样多数类（原型生成/选择、`Instance Hardness Threshold` 剔除最难分样本）、过采样少数类（朴素随机过采样、**SMOTE** 均匀插值合成新样本 vs. **ADASYN** 聚焦难分边界合成）、以及混合清洗（**SMOTETomek / SMOTEENN** 清除插值引入的噪声点）。"
          }
        ],
        "formula": "$$\\begin{aligned}\n\\text{Prec} &= \\frac{TP}{TP+FP}, & \\text{Rec} &= \\frac{TP}{TP+FN}, & \\text{Spec} &= \\frac{TN}{TN+FP} \\\\\nF_1 &= \\frac{2PR}{P+R}, & \\text{Total Cost} &= \\sum_{i,j} f(i,j)\\,C(i,j)\n\\end{aligned}$$"
      }
    ]
  },
  {
    "id": "W08",
    "stage": "STAGE IV · TIME SERIES & DEEP LEARNING",
    "code": "W08",
    "titleEn": "Time Series I: Patterns, Decomposition, Smoothing, ETS & Trend Regression",
    "titleZh": "时间序列 I：预测分类、分解、六大平滑法（SMA/WMA/SES/DMV/Holt/HW）与趋势回归",
    "pdf": "resources/slides/W08_Time_Series_I.pdf",
    "examTag": "手算+选型必考",
    "sections": [
      {
        "titleEn": "1. Forecasting Taxonomy, 5 Patterns & Additive vs. Multiplicative Decomposition",
        "titleZh": "1. 定性 vs 定量预测、五大时序形态与加法/乘法分解",
        "slide": 8,
        "paragraphs": [
          {
            "en": "Forecasting methods split into Qualitative/Judgmental (Historical Analogy, Delphi Method, Market Research — used when historical data is absent) and Quantitative (Extrapolation/Time Series vs. Econometric/Causal). Five fundamental time-series patterns: Horizontal (stationary level), Trend, Seasonal (fixed calendar cycle: quarterly 4, monthly 12), Seasonal + Trend, and Cyclical (irregular multi-year business cycles).",
            "zh": "预测方法分两大类：**定性/判断预测**（历史类比 Historical Analogy、德尔菲法 Delphi Method、市场调研——在缺乏历史数据时使用）与**定量预测**（时间序列外推法 vs 因果计量法）。五大基本形态：水平（Horizontal）、趋势（Trend）、季节（Seasonal，固定日历周期如季度 4、月度 12）、趋势+季节、周期（Cyclical，不固定长度经济周期）。"
          },
          {
            "en": "Decomposition Models: Additive Model $Y_t = T_t + S_t + C_t + I_t$ (seasonal swings stay constant in magnitude regardless of trend); Multiplicative Model $Y_t = T_t \\times S_t \\times C_t \\times I_t$ (seasonal swings grow proportionally with level; becomes linear after taking natural log $\\ln Y_t$, primary focus for seasonal business series).",
            "zh": "时间序列分解：**加法模型** $Y_t = T_t + S_t + C_t + I_t$（季节波动幅度恒定）；**乘法模型** $Y_t = T_t \\times S_t \\times C_t \\times I_t$（季节振幅随水平同比例放大，取自然对数 $\\ln Y_t$ 后化为线性加法，是商业季节序列的重点）。"
          }
        ]
      },
      {
        "titleEn": "2. Six Smoothing Methods: SMA, WMA, SES, DMV, Holt-Linear & Holt-Winters (ETS)",
        "titleZh": "2. 六大平滑法公式、算例与 ETS (Error, Trend, Seasonality) 完整对照",
        "slide": 22,
        "paragraphs": [
          {
            "zh": "指数平滑家族按“无趋势无季节 → 有趋势 → 有趋势且有季节”逐层升级：**SES**（仅平滑水平 $\\alpha$）、**Holt-Linear**（叠加趋势平滑 $\\beta$）、**Holt-Winters**（再叠加季节平滑 $\\gamma$）。在所有方法中，平滑参数（$\\alpha, \\beta, \\gamma \\in (0, 1)$）越大表示越看重最新观测、反应越快；越小表示越平滑、抗噪越强。",
            "en": "Exponential smoothing upgrades step by step from level-only (**SES**, $\\alpha$) to level + trend (**Holt-Linear**, $\\alpha, \\beta$) to level + trend + seasonality (**Holt-Winters**, $\\alpha, \\beta, \\gamma$). Across all variants, larger smoothing weights react faster to recent shifts while smaller weights smooth out random noise."
          }
        ],
        "table": {
          "headers": [
            "Method / 方法",
            "Core Formula / Mechanism 公式与机制",
            "Best-Fit Pattern & ETS Code"
          ],
          "rows": [
            [
              "**SMA** 简单移动平均",
              "$F_{t+1} = \\frac{1}{m}\\sum_{k=0}^{m-1} Y_{t-k}$ (equal weights $1/m$; lags trend)",
              "Horizontal (no trend, no seasonality)"
            ],
            [
              "**WMA** 加权移动平均",
              "$F_{t+1} = \\sum w_k Y_{t-k}$ ($\\sum w_k = 1$; higher weights on recent obs)",
              "Horizontal with shifting level"
            ],
            [
              "**SES** 简单指数平滑",
              "$F_{t+1} = L_t = (1-\\alpha)L_{t-1} + \\alpha Y_t = L_{t-1} + \\alpha(Y_t - L_{t-1})$, $L_1=Y_1$",
              "Horizontal; `ETS(A, N, N)`"
            ],
            [
              "**DMV** 二次移动平均",
              "Computes MA $M_t$ and MA-of-MA $D_t$; adjusts lag via $L_t = M_t + (M_t - D_t)$",
              "Trend, no seasonality"
            ],
            [
              "**Holt-Linear** 霍尔特线性",
              "$\\ell_t = \\alpha Y_t + (1-\\alpha)(\\ell_{t-1}+b_{t-1})$; $b_t = \\beta(\\ell_t-\\ell_{t-1})+(1-\\beta)b_{t-1}$; $\\hat{Y}_{t+h}=\\ell_t+hb_t$",
              "Trend; `ETS(A, A, N)` / damped `ETS(A, Ad, N)`"
            ],
            [
              "**Holt-Winters** 温特斯",
              "Adds seasonal update $s_t = \\gamma(Y_t-\\ell_{t-1}-b_{t-1})+(1-\\gamma)s_{t-m}$; $\\hat{Y}_{t+h}=\\ell_t+hb_t+s_{t+h-m}$",
              "Trend + Seasonality; `ETS(A, A, A)` / `ETS(A, Ad, A)`"
            ]
          ]
        },
        "worked": [
          {
            "titleZh": "简单指数平滑（SES）两步递推手算",
            "titleEn": "Simple Exponential Smoothing (SES) Hand-Calc",
            "givenZh": "历史观测 $Y_1 = 200,\\; Y_2 = 250,\\; Y_3 = 230$；平滑系数 $\\alpha = 0.2$；初始水平 $L_1 = Y_1 = 200$。",
            "givenEn": "Observations $Y_1 = 200,\\; Y_2 = 250,\\; Y_3 = 230$; $\\alpha = 0.2$; initial level $L_1 = Y_1 = 200$.",
            "steps": [
              {
                "zh": "第 2 期预测 $F_2$（由第 1 期水平给出）",
                "en": "Forecast for Period 2",
                "math": "$$F_2 = L_1 = 200$$"
              },
              {
                "zh": "观察到 $Y_2 = 250$，用误差修正公式更新水平 $L_2$ 即得 $F_3$",
                "en": "Update level $L_2$ (= $F_3$) after observing $Y_2 = 250$",
                "math": "$$F_3 = L_2 = L_1 + \\alpha(Y_2 - L_1) = 200 + 0.2(250 - 200) = 210$$"
              },
              {
                "zh": "观察到 $Y_3 = 230$，更新水平 $L_3$ 即得第 4 期预测 $F_4$",
                "en": "Update level $L_3$ (= $F_4$) after observing $Y_3 = 230$",
                "math": "$$F_4 = L_3 = L_2 + \\alpha(Y_3 - L_2) = 210 + 0.2(230 - 210) = 214$$"
              }
            ],
            "resultZh": "递推预测结果：$F_2 = 200,\\; F_3 = 210,\\; F_4 = \\mathbf{214}$（记住两种等价写法：$\\alpha Y_t + (1-\\alpha)F_t = F_t + \\alpha(Y_t - F_t)$）。",
            "resultEn": "Forecasts: $F_2 = 200,\\; F_3 = 210,\\; F_4 = \\mathbf{214}$ (both $\\alpha Y_t + (1-\\alpha)F_t$ and $F_t + \\alpha(Y_t - F_t)$ are identical)."
          },
          {
            "titleZh": "Holt 线性趋势平滑（Double Exponential）手算",
            "titleEn": "Holt's Linear Trend Smoothing Hand-Calc",
            "givenZh": "初值 $\\ell_1 = 100,\\; b_1 = 5$；第 2 期实际值 $Y_2 = 110$；参数 $\\alpha = 0.2,\\; \\beta = 0.1$。",
            "givenEn": "Initial $\\ell_1 = 100,\\; b_1 = 5$; actual $Y_2 = 110$; parameters $\\alpha = 0.2,\\; \\beta = 0.1$.",
            "steps": [
              {
                "zh": "更新第 2 期水平项 $\\ell_2$（新观测 $Y_2$ 与原预测 $\\ell_1+b_1=105$ 加权）",
                "en": "Update Level $\\ell_2$",
                "math": "$$\\ell_2 = \\alpha Y_2 + (1-\\alpha)(\\ell_1 + b_1) = 0.2(110) + 0.8(100 + 5) = 22 + 84 = 106$$"
              },
              {
                "zh": "更新第 2 期趋势斜率 $b_2$（最新水平增量 $\\ell_2 - \\ell_1 = 6$ 与旧斜率 $b_1$ 加权）",
                "en": "Update Trend $b_2$",
                "math": "$$b_2 = \\beta(\\ell_2 - \\ell_1) + (1-\\beta)b_1 = 0.1(106 - 100) + 0.9(5) = 0.6 + 4.5 = 5.1$$"
              },
              {
                "zh": "代入未来 $h$ 步预测公式 $\\hat{Y}_{2+h} = \\ell_2 + h\\,b_2$",
                "en": "Forecast 1 and 2 steps ahead",
                "math": "$$\\begin{aligned}\\hat{Y}_3 &= \\ell_2 + 1\\cdot b_2 = 106 + 5.1 = 111.1 \\\\ \\hat{Y}_4 &= \\ell_2 + 2\\cdot b_2 = 106 + 2(5.1) = 116.2\\end{aligned}$$"
              }
            ],
            "resultZh": "一步预测 $\\hat{Y}_3 = \\mathbf{111.1}$，两步预测 $\\hat{Y}_4 = \\mathbf{116.2}$（与 SES 持平预测不同，Holt 按斜率 $b_2$ 持续外推！）。",
            "resultEn": "1-step $\\hat{Y}_3 = \\mathbf{111.1}$, 2-step $\\hat{Y}_4 = \\mathbf{116.2}$ (unlike SES flat forecasts, Holt projects trend $b_2$ linearly!)."
          }
        ]
      },
      {
        "titleEn": "3. Time Series Regression (Linear/Exponential Trend, Seasonal Dummies & Lags)",
        "titleZh": "3. 时间序列回归：线性/指数趋势对数线性化、季节哑变量与滞后特征",
        "slide": 41,
        "paragraphs": [
          {
            "en": "Linear Trend Regression $Y_t = a + b t + e_t$ assumes constant absolute amount of change $b$ per period. Exponential Trend Regression $Y_t = c e^{bt} u_t$ assumes constant percentage change per period: linearize via $\\ln(Y_t) = a + b t + e_t$, where slope $b$ approximates the percentage growth per period (e.g., $b=0.05 \\implies \\approx +5\\%$ per period). Model seasonality via seasonal dummy variables ($m-1$ dummies) or cyclical features, and construct lagged features ($Y_{t-1}, Y_{t-2}$) to feed into `scikit-learn` regressors.",
            "zh": "每期增减固定绝对量用**线性趋势回归** $Y_t=a+bt+e_t$；每期按固定百分比增长用**指数趋势回归** $Y_t=ce^{bt}u_t$，两边取自然对数化为 $\\ln(Y_t)=a+bt+e_t$，斜率 $b=0.05$ 直接近似代表每期增长 $+5\\%$！季节性用 $m-1$ 个季节哑变量或周期编码建模，并构造滞后列 $Y_{t-1}, Y_{t-2}$ 送入 `scikit-learn` 模型。"
          }
        ]
      }
    ]
  },
  {
    "id": "W09",
    "stage": "STAGE IV · TIME SERIES & DEEP LEARNING",
    "code": "W09",
    "titleEn": "Time Series II: Randomness, Stationarity, AR/MA, ARIMA & ADL",
    "titleZh": "时间序列 II：残差白噪声、自相关、平稳性检验、ARIMA/SARIMA 与因果 ADL",
    "pdf": "resources/slides/W09_Time_Series_II.pdf",
    "examTag": "Sample Q5 必考",
    "sections": [
      {
        "titleEn": "1. Residual Randomness, Autocorrelation, Random Walk & Stationarity",
        "titleZh": "1. 残差白噪声、自相关公式、随机游走与平稳化三步流水线",
        "slide": 12,
        "paragraphs": [
          {
            "en": "Testing for Randomness: In $Y_t = \\text{Fitted Value} + \\text{Residual}$, a well-specified model captures all forecastable structure so leftover residuals behave as unpredictable white noise. Autocorrelation $r_k$ measures correlation between $Y_t$ and lagged $Y_{t-k}$. In a Random Walk Model ($Y_t = Y_{t-1} + m + e_t$), the series itself is non-stationary (high slowly decaying ACF), whereas its first differences ($\\Delta Y_t = Y_t - Y_{t-1} = m + e_t$) ARE stationary white noise! Regressing non-stationary trends directly causes spurious regression.",
            "zh": "**残差随机性检验**：理想模型应把可预测结构全部提干净，留下的残差应是不可预测的纯白噪声。**滞后 $k$ 阶自相关 $r_k$** 度量 $Y_t$ 与 $Y_{t-k}$ 的相关性（即 ACF 图纵轴）。**随机游走（Random Walk）** $Y_t = Y_{t-1} + m + e_t$ 本身非平稳（ACF 衰减极慢），但一阶差分 $\\Delta Y_t = Y_t - Y_{t-1}$ 是平稳白噪声！对非平稳趋势直接回归会导致**伪回归（Spurious Regression）**。"
          },
          {
            "en": "Stationarity & 3-Step Stabilization Pipeline (Slide 34–36): ARMA requires a stationary series: (1) no trend (constant mean), (2) constant variance, and (3) no seasonality. Stabilize via: (a) Box-Cox transform ($w_t = (y_t^\\lambda - 1)/\\lambda$ for $\\lambda\\neq 0$, $\\ln y_t$ for $\\lambda=0, y_t>0$) to stabilize variance → (b) Deseasonalize (lag-$m$ seasonal diff or subtract seasonal averages) → (c) Differencing $\\Delta y_t = y_t - y_{t-1}$ to remove trend → verify with **KPSS Test** (`H0`: data IS stationary; if $p < 0.05$, reject $H_0 \\implies$ non-stationary at 95% confidence!).",
            "zh": "**平稳性三条件**：无趋势（均值恒定）、方差恒定、无季节性。**标准三步平稳化（Slide 34–36）**：① **Box-Cox 变换**稳方差（$\\lambda=0$ 即 $\\ln y_t$）→ ② **去季节性**（季节差分或减月均值）→ ③ **一阶差分**去趋势 → 用 **KPSS 检验**确认（**原假设 $H_0$ 是“平稳”**，若 $p<0.05$ 则拒绝平稳即非平稳、须继续差分，与 ADF 方向完全相反！）。"
          }
        ],
        "formula": "$$\\begin{aligned}\nr_k &= \\frac{\\sum_{t=k+1}^{n}(y_t-\\bar{y})(y_{t-k}-\\bar{y})}{\\sum_{t=1}^{n}(y_t-\\bar{y})^2} \\\\\nw_t &= \\begin{cases}(y_t^\\lambda - 1)/\\lambda, & \\lambda\\neq 0\\\\ \\ln y_t, & \\lambda = 0\\end{cases}\n\\end{aligned}$$"
      },
      {
        "titleEn": "2. AR(p), MA(q), ARIMA(p,d,q), SARIMA & ADL Causal Regression",
        "titleZh": "2. AR/MA、PACF/ACF 定阶铁律、ARIMA 还原手算与因果 ADL",
        "slide": 27,
        "paragraphs": [
          {
            "zh": "**ARIMA$(p,d,q)$** 在 $d$ 阶差分后的平稳序列上建立 ARMA$(p,q)$（一阶差分 $d=1: y_t - y_{t-1}$；二阶差分 $d=2: y_t - 2y_{t-1} + y_{t-2}$）。特例：白噪声 = `ARIMA(0,0,0)`、AR($p$) = `ARIMA(p,0,0)`、MA($q$) = `ARIMA(0,0,q)`；AR(1) 平稳当且仅当 $|\\phi_1| < 1$（$\\phi_1 = 1$ 退化为随机游走）。若需引入外部因果解释变量（如广告费、利率及其滞后项），改用 **ADL（Autoregressive Distributed Lag 自回归分布滞后模型）**。",
            "en": "ARIMA(p, d, q) applies ARMA(p, q) to the $d$-th differenced series ($d=1: y'_t = y_t - y_{t-1}$; $d=2: y''_t = y_t - 2y_{t-1} + y_{t-2}$). Special cases: White noise = `ARIMA(0,0,0)`, AR($p$) = `ARIMA(p,0,0)`, MA($q$) = `ARIMA(0,0,q)`. An AR(1) process is stationary iff $|\\phi_1|<1$ ($\\phi_1=1$ gives a Random Walk). To include external causal predictors and their lags, use an ADL (Autoregressive Distributed Lag) model."
          }
        ],
        "table": {
          "headers": [
            "Component",
            "Equation Term",
            "Order Selection Plot",
            "Key Distinction"
          ],
          "rows": [
            [
              "AR($p$) Auto-Regressive",
              "$\\varphi_1 y_{t-1} + \\dots + \\varphi_p y_{t-p}$",
              "Use **PACF** plot (direct corr; cuts off past lag $p$)",
              "$\\varphi=0$: white noise; $\\varphi=1$: random walk"
            ],
            [
              "I($d$) Integrated",
              "$y'_t = \\Delta^d y_t$ ($d$-th difference)",
              "Slow ACF decay $\\implies$ difference ($d=1,2$)",
              "Converts trending price (e.g. BTC) to stationary changes"
            ],
            [
              "MA($q$) Moving Average",
              "$\\theta_1 \\varepsilon_{t-1} + \\dots + \\theta_q \\varepsilon_{t-q}$",
              "Use **ACF** plot (direct+indirect; cuts off past lag $q$)",
              "Regresses on past forecast ERRORS (distinct from ETS SMA!)"
            ],
            [
              "Seasonal $(P,D,Q)_m$",
              "Lag-$m$ seasonal AR/Diff/MA",
              "Inspect lag-$m$ spikes ($m=4$ Q, $12$ M, $7$ W)",
              "`seasonal_order=(P, D, Q, m)`"
            ]
          ]
        },
        "code": "from statsmodels.tsa.stattools import kpss\nfrom statsmodels.tsa.arima.model import ARIMA\nstat, pval, _, _ = kpss(btc['Close'])   # p < 0.05 => non-stationary!\n# order=(2,1,0) fits AR(2) on 1st-diff & integrates back automatically!\nfc = ARIMA(btc['Close'], order=(2, 1, 0)).fit().forecast(5).round(2)",
        "pitfall": "切记 Simpler model is preferred（奥卡姆剃刀）：当 PACF 在 lag 2 显著截尾、高阶偶有微弱毛刺时优先选简洁阶数 $p=2$；且时序验证必须用**滚动前向验证（Rolling-Forward CV）**，严禁随机打乱！",
        "worked": {
          "titleZh": "ARIMA(1, 1, 0) 一阶差分预测与还原手算",
          "titleEn": "ARIMA(1, 1, 0) 1st-Difference Forecast & Back-Integration",
          "givenZh": "历史原值 $y_{t-1} = 96,\\; y_t = 100$；对一阶差分序列 $D_t = y_t - y_{t-1}$ 拟合出 AR(1) 模型 $\\hat{D}_{t+1} = 0.5\\,D_t$。",
          "givenEn": "Observed $y_{t-1} = 96,\\; y_t = 100$; fitted AR(1) on first differences $D_t = y_t - y_{t-1}$ is $\\hat{D}_{t+1} = 0.5\\,D_t$.",
          "steps": [
            {
              "zh": "计算当期一阶差分值 $D_t$",
              "en": "Compute current 1st difference $D_t$",
              "math": "$$D_t = y_t - y_{t-1} = 100 - 96 = 4$$"
            },
            {
              "zh": "用平稳的 AR(1) 方程预测下一期增量 $\\hat{D}_{t+1}$",
              "en": "Forecast next-period change $\\hat{D}_{t+1}$",
              "math": "$$\\hat{D}_{t+1} = 0.5 \\times D_t = 0.5 \\times 4 = 2$$"
            },
            {
              "zh": "积分还原（加回当期原值 $y_t$，切记别把差分值直接当答案！）",
              "en": "Integrate back to original scale by adding $y_t$",
              "math": "$$\\hat{y}_{t+1} = y_t + \\hat{D}_{t+1} = 100 + 2 = 102$$"
            }
          ],
          "resultZh": "下一期原尺度预测值 **$\\hat{y}_{t+1} = 102$**（考试最易扣分点：算完 $\\hat{D}_{t+1}=2$ 后忘记加回 $y_t$！）。",
          "resultEn": "Original-scale forecast **$\\hat{y}_{t+1} = 102$** (classic exam trap: forgetting to add $y_t$ back!)."
        }
      }
    ]
  },
  {
    "id": "W10",
    "stage": "STAGE IV · TIME SERIES & DEEP LEARNING",
    "code": "W10",
    "titleEn": "Deep Learning: ANN, Activations, RNN/LSTM, CNN & Text Mining (NLP)",
    "titleZh": "深度学习：神经网络、四大激活函数、RNN/LSTM、CNN 图像与文本挖掘（TF-IDF）",
    "pdf": "resources/slides/W10_Deep_Learning.pdf",
    "examTag": "结构与参数辨析",
    "sections": [
      {
        "titleEn": "1. Why Deep Learning, Perceptron vs. FFNN & 4 Activation Functions",
        "titleZh": "1. 感知机与 XOR 瓶颈、ANN 实施三步与四大激活函数",
        "slide": 17,
        "paragraphs": [
          {
            "en": "Why Deep Learning? Classical ML struggles with the curse of dimensionality, massive datasets, manual feature extraction, and unstructured data (images, speech, text). A single-layer Perceptron computes a linear boundary ($-W_0 + W_1 a_1 + W_2 a_2 = 0$), solving linearly separable logic (AND/OR) but incapable of solving XOR—requiring hidden layers (FFNN/MLP) + nonlinear activations.",
            "zh": "为什么需要深度学习？传统机器学习依赖手工特征工程，难以处理图像、语音、文本等高维非结构化数据。单层感知机只画一条直线，能解线性可分的 AND/OR，但解不了 XOR，必须引入**隐藏层 + 非线性激活函数**构成多层前馈网络（FFNN/MLP）。"
          },
          {
            "zh": "**ANN 实施三步**：① 设计网络拓扑（如 MNIST $28\\times 28=784$ 输入 $\\to$ 隐藏层 $\\to$ 10 类输出）；② 选激活函数：**Sigmoid** 映射到 $(0,1)$（二分类输出）、**Tanh** 映射到 $(-1,1)$（零中心）、**ReLU** $\\max(0,z)$（隐藏层主力，缓解梯度消失）、**Softmax**（多分类输出概率和为 1）；③ 用反向传播 + 梯度下降最小化正则化损失（目标函数非凸可能陷局部最优，靠 **Early Stopping / Dropout / $L_2$** 防过拟合）。",
            "en": "ANN Implementation (3 Steps): (1) Design topology (e.g., MNIST $28\\times 28 = 784$ inputs $\\to$ hidden layers $\\to$ 10 output probabilities); (2) Choose activations: **Sigmoid** $(0,1)$ (binary output), **Tanh** $(-1,1)$ (zero-centered), **ReLU** $\\max(0,z)$ (standard hidden layer, mitigates vanishing gradient), **Softmax** (multi-class output probabilities summing to 1); (3) Train via Backpropagation + Gradient Descent minimizing regularized cost (non-convex loss may hit local optima; curb overfitting via Early Stopping, Dropout, and $L_2$ weight decay)."
          }
        ],
        "formula": "$$\\begin{aligned}\nz &= w^T x + b, & \\sigma(z) &= \\frac{1}{1+e^{-z}}, & \\tanh(z) &= \\frac{e^z-e^{-z}}{e^z+e^{-z}} \\\\\n\\text{ReLU}(z) &= \\max(0,z), & \\text{Softmax}(z_k) &= \\frac{e^{z_k}}{\\sum_j e^{z_j}}\n\\end{aligned}$$",
        "worked": {
          "titleZh": "单神经元前向传播手算（线性求和 → 激活函数）",
          "titleEn": "Single-Neuron Forward Pass Hand-Calc",
          "givenZh": "输入向量 $x = [1,\\; 2]$，权重 $w = [0.5,\\; -1]$，偏置项 $b = 0.5$。",
          "givenEn": "Input $x = [1,\\; 2]$, weights $w = [0.5,\\; -1]$, bias $b = 0.5$.",
          "steps": [
            {
              "zh": "计算加权线性组合 $z = w^T x + b$",
              "en": "Compute linear pre-activation $z$",
              "math": "$$z = (0.5)(1) + (-1)(2) + 0.5 = 0.5 - 2 + 0.5 = -1$$"
            },
            {
              "zh": "通过 Sigmoid 激活函数（输出概率）",
              "en": "Pass through Sigmoid activation",
              "math": "$$\\sigma(-1) = \\frac{1}{1 + e^{-(-1)}} = \\frac{1}{1 + e^1} \\approx \\frac{1}{3.718} \\approx 0.269$$"
            },
            {
              "zh": "通过 ReLU 激活函数（隐藏层常用）",
              "en": "Pass through ReLU activation",
              "math": "$$\\text{ReLU}(-1) = \\max(0,\\; -1) = 0$$"
            }
          ],
          "resultZh": "同一输入 $z = -1$：Sigmoid 输出 **$0.269$**（低于 0.5 判负类），ReLU 输出 **$0$**（负数直接截断归零）。",
          "resultEn": "At $z = -1$: Sigmoid outputs **$0.269$** (class 0 at threshold 0.5), while ReLU clips negative values to **$0$**."
        }
      },
      {
        "titleEn": "2. Sequence Modeling: Vanilla RNN vs. LSTM (4-Step Gates)",
        "titleZh": "2. 序列循环网络 RNN 两大痛点与 LSTM 四步门控机制",
        "slide": 64,
        "paragraphs": [
          {
            "en": "RNNs introduce recurrent cycles and hidden state $h_t = f_W(h_{t-1}, x_t)$ (typically with `tanh`) sharing the SAME parameter set $W$ across all time steps. Unrolling across time forms a DAG supporting backpropagation through time. Flexible architectures: 1-to-many (image captioning), many-to-1 (sentiment classification), many-to-many (machine translation, video classification). Windowing rule: `history_size = freq * days` (e.g., hourly $\\times 5$ days $= 120$).",
            "zh": "循环神经网络（RNN）跨时间步共享同一套权重 $W$ 并传递隐藏状态 $h_t = f_W(h_{t-1}, x_t)$，按时间展开成有向无环图（DAG）做反向传播。支持一对多（看图说话）、多对一（情感分类）与多对多（机器翻译）。时序滑窗长度公式：`history_size = freq * days`（如小时级 $\\times 5$ 天 $= 120$）。"
          },
          {
            "en": "Two Fatal Problems of Vanilla RNNs: (1) Forgetting distant information in long sequences; (2) Vanishing Gradient Problem during backprop through time. LSTM solves both via a Cell State ($C_t$) conveyor belt regulated by Sigmoid gates ($0=$ block, $1=$ pass) in 4 steps: (1) Forget Gate ($f_t$): decides what to discard from $C_{t-1}$; (2) Input Gate & Candidate ($C'_t$): decides what new info to store; (3) Cell State Update: linearly combines retained old + new state $C_t = f_t \\odot C_{t-1} + i_t \\odot C'_t$; (4) Output Gate: selects what part of $C_t$ outputs as $h_t$.",
            "zh": "**普通 RNN 两大致命缺陷**：① 遗忘长序列远期信息；② 跨时间步反向传播的**梯度消失（Vanishing Gradient）**。**LSTM** 引入**细胞状态 $C_t$（信息传送带）**与四步门控（Sigmoid 0=拦截, 1=放行）：① **遗忘门 $f_t$**（决定丢弃多少旧记忆）→ ② **输入门与候选状态 $C'_t$**（决定写入多少新信息）→ ③ **细胞状态线性更新** $C_t = f_t\\odot C_{t-1} + i_t\\odot C'_t$ → ④ **输出门**（决定输出哪部分为 $h_t$）。"
          }
        ]
      },
      {
        "titleEn": "3. Text Mining (NLP & TF-IDF) and CNN Image Mining",
        "titleZh": "3. 文本挖掘（TF-IDF 算例）与图像 CNN 三大核心优势",
        "slide": 85,
        "paragraphs": [
          {
            "en": "Text Mining & NLP imposes structure on unstructured text (reviews, tweets, filings): Tokenization → Stopwords removal (`the, and, is`) → Stemming (`taxes/taxation -> tax`) → Bag-of-Words / Document-Term Matrix weighted by **TF-IDF** ($\\text{TF}_{i,j} \\times \\log(N / \\text{Count}(i))$ — high when frequent in doc $j$ AND rare across $N$ corpus docs) → Sentiment Analysis, Stock Price Sentiment Forecasting, Topic Modeling, and Question–Answering (QA) Systems.",
            "zh": "**文本挖掘与 NLP 流程**：先将非结构化文本（评论/推文/研报）结构化：分词 Tokenization → 去停用词 Stopwords → **词干提取 Stemming**（`taxes/taxation → tax`）→ 构建词频矩阵并用 **TF-IDF** 加权（本文高频且全库 $N$ 篇中罕见的词权重最高；常见词如 `the` 全库都有则 $\\log(1)=0$ 权重归零！）→ 应用于情感分析、金融舆情股价预测、主题模型与问答系统（QA）。"
          }
        ],
        "formula": "$$\\text{IDF}(i) = \\log\\!\\left(\\frac{N}{\\text{Count}(i)}\\right), \\qquad \\text{TF-IDF}_{i,j} = \\text{TF}_{i,j} \\times \\text{IDF}(i)$$",
        "table": {
          "headers": [
            "Approach on Images",
            "Fatal Drawback / Core Advantage",
            "Trainable Parameters"
          ],
          "rows": [
            [
              "Traditional ML (PCA + SVM)",
              "Relies on handcrafted features; ignores 2D spatial structure & edges",
              "N/A"
            ],
            [
              "Dense ANN on flattened pixels",
              "Destroys 2D spatial locality; massive parameter explosion & overfitting",
              "Huge ($H \\times W \\times C \\times N_{\\text{hidden}}$)"
            ],
            [
              "**CNN** (`Conv->ReLU->MaxPool->Flatten->FC`)",
              "**3 Advantages**: (1) Local connectivity (2D edges/parts); (2) Weight sharing (shared small kernels); (3) Translation invariance (MaxPool)",
              "ONLY **CONV** & **FC** layers have trainable params!"
            ]
          ]
        }
      }
    ]
  },
  {
    "id": "W11",
    "stage": "STAGE V · MODEL ASSESSMENT & SELECTION",
    "code": "W11",
    "titleEn": "Model Assessment, Validation, Pruning, Clustering Eval & A/B Testing",
    "titleZh": "模型评估全章：连续误差、ROC/AUC、嵌套 CV、树剪枝、聚类评估、A/B 与消融实验",
    "pdf": "resources/slides/W11_Model_Assessment.pdf",
    "examTag": "压轴大题核心",
    "sections": [
      {
        "titleEn": "1. Continuous Prediction Metrics & ROC / AUC",
        "titleZh": "1. 连续回归五大误差指标（含算例）与 ROC/AUC 判读",
        "slide": 12,
        "paragraphs": [
          {
            "zh": "评估连续型回归或时间序列预测时，不能只看单一误差：须区分“看偏差方向（Average Error）”、“稳健绝对误差（MAE/MAD）”、“重罚离群大错（RMSE/SSE）”、“跨量纲百分比误差（MAPE）”与“解释方差比例（$R^2$）”。下面用极简 2 点算例一眼看穿五个指标的区别：",
            "en": "Never rely on a single metric for continuous regression or forecasting: distinguish bias direction (Average Error), robust absolute error (MAE/MAD), heavy penalty on large errors (RMSE/SSE), scale-free percentage error (MAPE), and variance explained ($R^2$). The 2-point example below contrasts all five side by side:"
          },
          {
            "en": "ROC Curve & AUC: Plots TPR (Recall, Y-axis) vs. FPR ($FP/(FP+TN)$, X-axis) across decision thresholds. Diagonal = random guess ($\\text{AUC}=0.5$); top-left corner = ideal ($\\text{AUC}=1.0$). Key advantage: ROC/AUC does not depend on class distribution, making it ideal for rare-event/imbalanced classification.",
            "zh": "**ROC 曲线与 AUC**：纵轴 TPR（召回率）、横轴 FPR（假阳率）。对角线代表随机瞎猜（$\\text{AUC}=0.5$），越靠近**左上角**越好（理想 $1.0$）；最大优势是不依赖正负类比例，极适合不平衡/罕见事件评估。"
          }
        ],
        "table": {
          "headers": [
            "Metric / 指标",
            "Formula / 公式",
            "Interpretation / 核心解读"
          ],
          "rows": [
            [
              "**Average Error**",
              "$\\frac{1}{n}\\sum e_i$",
              "Retains sign — reveals systematic over- or under-prediction (bias)"
            ],
            [
              "**MAE / MAD**",
              "$\\frac{1}{n}\\sum |e_i|$",
              "Average absolute error magnitude (robust to outliers)"
            ],
            [
              "**MAPE**",
              "$\\frac{100\\%}{n}\\sum |e_i / y_i|$",
              "Scale-free percentage deviation from actuals (fails if $y_i=0$)"
            ],
            [
              "**RMSE & Total SSE**",
              "$\\text{RMSE}=\\sqrt{\\frac{1}{n}\\sum e_i^2};\\; \\text{SSE}=\\sum e_i^2$",
              "Same units as $Y$; penalizes large errors heavily ($\\text{RMSE} \\ge \\text{MAE}$)"
            ]
          ]
        },
        "worked": {
          "titleZh": "连续回归五大误差指标对照手算",
          "titleEn": "Five Continuous Regression Metrics Hand-Calc",
          "givenZh": "真实值 $y = [10,\\; 20]$（均值 $\\bar{y} = 15$），模型预测值 $\\hat{y} = [12,\\; 18]$（样本量 $n = 2$）。",
          "givenEn": "Actuals $y = [10,\\; 20]$ ($\\bar{y} = 15$), predictions $\\hat{y} = [12,\\; 18]$ ($n = 2$).",
          "steps": [
            {
              "zh": "算逐点残差 $e_i = y_i - \\hat{y}_i$ 与均值误差（Average Error）",
              "en": "Compute residuals $e_i$ and Average Error",
              "math": "$$e = [10-12,\\; 20-18] = [-2,\\; +2], \\qquad \\text{Avg Error} = \\frac{-2 + 2}{2} = 0$$",
              "noteZh": "正负误差完全抵消！Average Error 只能查系统性高估/低估，绝不能衡量预测精度。",
              "noteEn": "Positive and negative errors cancel—only diagnoses systematic bias, never overall accuracy!"
            },
            {
              "zh": "算 MAE / MAD（平均绝对误差）与 RMSE（均方根误差）",
              "en": "Compute MAE and RMSE",
              "math": "$$\\begin{aligned}\n\\text{MAE} &= \\frac{|-2| + |+2|}{2} = 2 \\\\\n\\text{RMSE} &= \\sqrt{\\frac{(-2)^2 + (+2)^2}{2}} = \\sqrt{4} = 2\n\\end{aligned}$$"
            },
            {
              "zh": "算 MAPE（平均绝对百分比误差，无量纲）",
              "en": "Compute scale-free MAPE",
              "math": "$$\\text{MAPE} = \\frac{1}{2}\\left(\\frac{|-2|}{10} + \\frac{|+2|}{20}\\right) \\times 100\\% = \\frac{20\\% + 10\\%}{2} = 15\\%$$"
            },
            {
              "zh": "算决定系数 $R^2$（对照常数均值基线 $\\text{SST}$）",
              "en": "Compute $R^2$ against mean baseline SST",
              "math": "$$\\begin{aligned}\n\\text{SSE} &= 4 + 4 = 8, \\qquad \\text{SST} = (10-15)^2 + (20-15)^2 = 50 \\\\\nR^2 &= 1 - \\frac{8}{50} = 0.84\n\\end{aligned}$$"
            }
          ],
          "resultZh": "Avg Error $= 0$（抵消），MAE $= 2$，RMSE $= 2$，MAPE $= \\mathbf{15\\%}$，$R^2 = \\mathbf{0.84}$（模型解释了 84% 的目标方差）。",
          "resultEn": "Avg Error $= 0$ (cancelled), MAE $= 2$, RMSE $= 2$, MAPE $= \\mathbf{15\\%}$, $R^2 = \\mathbf{0.84}$ (84% of variance explained)."
        }
      },
      {
        "titleEn": "2. Validation Schemes, Hyperparameter Tuning & Nested CV",
        "titleZh": "2. 五大验证方案、超参调优与嵌套交叉验证（Nested CV）",
        "slide": 33,
        "paragraphs": [
          {
            "en": "Validation Methods: Hold-Out (80/20); K-Fold Cross-Validation (always report BOTH mean and standard deviation of fold errors $\\{e_1..e_K\\}$!); Random Subsampling; Rolling Forecasting (strictly chronological for time series, expanding vs. sliding window); Early Termination (stop training when validation error hits minimum).",
            "zh": "五大验证方式：留出法（Hold-Out）、**K 折交叉验证**（须同时汇报各折误差的**均值与标准差**！）、随机子采样、**时间序列滚动前向验证**（扩展窗 vs 固定滑动窗，严禁打乱）与**早停法（Early Termination）**。"
          },
          {
            "en": "Hyperparameter Tuning & Nested CV: Hyperparameters (tree depth, regularization $\\lambda$) are tuned via `GridSearchCV` or `RandomizedSearchCV`. Using standard CV simultaneously for tuning AND final evaluation leaks validation information and produces overly optimistic error estimates! Nested CV isolates the Inner CV loop (tuning) from the Outer CV loop (unbiased performance evaluation).",
            "zh": "**超参调优与嵌套交叉验证（Nested CV）**：用 `GridSearchCV`/`RandomizedSearchCV` 调参时，若在同一套 CV 上既选超参又报最终成绩会产生**数据泄露与乐观偏差**！**Nested CV** 将内层调参循环与外层无偏评估循环彻底隔离。"
          }
        ],
        "table": {
          "headers": [
            "Validation Strategy",
            "How It Splits Data",
            "Target Scenario & Strict Rule"
          ],
          "rows": [
            [
              "3-Way Hold-Out",
              "Train (fit weights) / Val (tune $\\lambda$) / Test (report once)",
              "Large i.i.d. datasets"
            ],
            [
              "K-Fold CV",
              "K equal folds; rotate val fold, report mean & std",
              "Moderate i.i.d. tabular datasets (`cross_val_score`)"
            ],
            [
              "Nested CV",
              "Inner CV tunes hyperparameters; Outer CV evaluates unbiased error",
              "Simultaneous model selection + unbiased evaluation"
            ],
            [
              "Rolling Forecasting",
              "Chronological train $[1..t]$, predict $t+1$, roll $t \\leftarrow t+1$",
              "**Mandatory for Time Series** (NO shuffling!)"
            ]
          ]
        }
      },
      {
        "titleEn": "3. Decision Tree Complexity: Pessimistic Error, Pre-Pruning & Post-Pruning",
        "titleZh": "3. 决策树复杂度控制：悲观误差、预剪枝四条件与后剪枝两操作",
        "slide": 60,
        "paragraphs": [
          {
            "zh": "**悲观误差估计（Pessimistic Error）**在训练误差率上叠加叶节点数惩罚项 $W\\cdot k / N_{\\text{train}}$，用来在不额外切验证集的情况下判断某棵子树是否值得剪枝（**切记：$k$ 只数叶子节点，绝不数内部节点！**教材取 $W=0.5$，真题样卷 P3 取 $W=1$）。",
            "en": "Pessimistic Error penalizes training error by adding $W\\cdot k / N_{\\text{train}}$, letting you decide whether to prune a subtree without a separate validation split (strictly count **leaf nodes** only for $k$; $W=0.5$ in textbook, $W=1$ in Sample P3)."
          },
          {
            "en": "Pre-Pruning (Early Stopping — 4 conditions): halt splitting early if (1) all instances share a class/attributes, (2) node sample count < threshold, (3) attributes are statistically independent of class ($\\chi^2$ test), or (4) impurity/generalization gain is below threshold. Post-Pruning: grow full tree first, then prune bottom-up via **Subtree Replacement** (replace subtree with a majority-class leaf if pessimistic/validation error improves) or **Subtree Raising** (replace subtree with its most frequent branch).",
            "zh": "**预剪枝（Pre-Pruning）四大早停条件**：① 节点纯净/属性相同；② 样本数低于阈值；③ $\\chi^2$ 独立性检验不显著；④ 纯度增益低于阈值。**后剪枝（Post-Pruning）两大操作**：先长满再自底向上执行 **子树替换（Subtree Replacement**，替换为多数类叶子）或 **子树提升（Subtree Raising**，用最常见分支替代整棵子树）。"
          }
        ],
        "formula": "$$e_{\\text{gen}}(T) = \\text{err}(T) + W\\frac{k}{N_{\\text{train}}} = \\frac{E_{\\text{train}} + W\\cdot k}{N_{\\text{train}}}$$",
        "pitfall": "审题看清 $W$（Sample P3 给 $W=1$，教材给 $W=0.5$）！并且记住复杂度曲线标准英文表述：Train Error drops monotonically; Validation Error is U-shaped (underfitting/high bias → optimal → overfitting/high variance).",
        "worked": {
          "titleZh": "决策树悲观误差与剪枝决策手算（Sample P3 同款）",
          "titleEn": "Pessimistic Error & Pruning Decision Hand-Calc",
          "givenZh": "训练集大小 $N_{\\text{train}} = 100$，每片叶子惩罚系数 $W = 1$。对比完整树（错 10 个、5 片叶子）vs. 剪枝后（错 12 个、2 片叶子）。",
          "givenEn": "$N_{\\text{train}} = 100$, leaf penalty $W = 1$. Compare Full Tree ($E=10, k=5$ leaves) vs. Pruned Tree ($E=12, k=2$ leaves).",
          "steps": [
            {
              "zh": "计算完整树（Full Tree）的悲观泛化误差",
              "en": "Compute Pessimistic Error of Full Tree",
              "math": "$$e_{\\text{gen}}(T_{\\text{full}}) = \\frac{E_{\\text{train}} + W\\cdot k}{N_{\\text{train}}} = \\frac{10 + 1 \\times 5}{100} = 0.15\\;(15\\%)$$"
            },
            {
              "zh": "计算剪枝后（Pruned Tree）的悲观泛化误差",
              "en": "Compute Pessimistic Error of Pruned Tree",
              "math": "$$e_{\\text{gen}}(T_{\\text{pruned}}) = \\frac{12 + 1 \\times 2}{100} = 0.14\\;(14\\%)$$"
            },
            {
              "zh": "比较两者大小并做剪枝决策",
              "en": "Compare and decide",
              "math": "$$e_{\\text{gen}}(T_{\\text{pruned}}) = 0.14 \\; < \\; 0.15 = e_{\\text{gen}}(T_{\\text{full}})$$"
            }
          ],
          "resultZh": "尽管剪枝后训练错分多了 2 个，但砍掉 3 片叶子省下的复杂度惩罚更大，总悲观误差更低（$0.14 < 0.15$）$\\implies$ **执行剪枝（PRUNE）**！",
          "resultEn": "Even though training errors rise by 2, removing 3 leaves lowers total pessimistic error ($0.14 < 0.15$) $\\implies$ **PRUNE**!"
        }
      },
      {
        "titleEn": "4. Unsupervised Clustering Eval, 6-Step A/B Testing & Ablation Tests",
        "titleZh": "4. 聚类评估（SSE/SSB）、六步 A/B 测试、消融实验与综合商业流水线",
        "slide": 74,
        "paragraphs": [
          {
            "en": "Evaluating Clustering (Unsupervised): Cluster Cohesion = within-cluster $\\text{SSE} = \\sum_i \\sum_{x\\in C_i} \\text{dist}(m_i, x)^2$ (lower is better; note increasing $K$ trivially reduces SSE!); Cluster Separation = between-cluster sum of squares $\\text{SSB} = \\sum_i |C_i|\\,\\text{dist}(m, m_i)^2$ (higher is better).",
            "zh": "**无监督聚类评估**：**簇内凝聚度 Cohesion** = 簇内 $\\text{SSE}$（越小越好，注意增大 $K$ 会自然让 SSE 变小，故需看手肘拐点）；**簇间分离度 Separation** = 簇间平方和 $\\text{SSB} = \\sum_i |C_i|\\,\\text{dist}(m, m_i)^2$（越大越好）。"
          },
          {
            "en": "A/B Testing (6-Step Framework) & Ablation Tests: Compare Treatment vs. Control via randomized experiments: (1) Define KPI & variation → (2) Formulate hypothesis → (3) Identify key variants affecting KPI → (4) Run randomized experiment (`t-test`, `DID` difference-in-differences) → (5) Test statistical significance ($p<0.05$) → (6) Conclude. Use **Ablation Tests** to verify whether each pipeline design choice (features, preprocessing, hybrid architecture) genuinely improves KPI. Capstone Example (Casino Revenue Management): Combine unsupervised customer segmentation with supervised demand regression—comparing per-segment models vs. segment-dummy model vs. unsegmented baseline.",
            "zh": "**六步 A/B 测试框架**：① 定义 KPI 与变体 → ② 提出假设 → ③ 识别关键影响变量 → ④ 运行随机实验（`t-test` 或双重差分 `DID`）→ ⑤ 检验显著性（$p<0.05$）→ ⑥ 得出上线结论。**消融实验（Ablation Tests）**用于逐一验证流水线中每项设计（特征、预处理、混合架构）是否真正带来 KPI 提升。**压轴商业案例（赌场收益管理）**：先无监督客户分群，再做有监督需求回归，横向对比“分群独立建模 vs. 加分群哑变量 vs. 不分群基线”。"
          }
        ],
        "formula": "$$\\begin{aligned}\n\\text{Cohesion (SSE)} &= \\sum_{i=1}^K \\sum_{x\\in C_i}\\text{dist}(m_i, x)^2 \\\\\n\\text{Separation (SSB)} &= \\sum_{i=1}^K |C_i|\\,\\text{dist}(m, m_i)^2\n\\end{aligned}$$"
      }
    ]
  }
];
