/* ==========================================================================
   02 · 讲义 (WEEK 01–11 COMPLETE LECTURE + TUTORIAL SYNTHESIS)
   Mapped directly to Prof. Junming Liu's Slides & Yaxue/Yanqin's Tutorials.
   Every section carries a `slide` anchor to jump the embedded original PDF.
   ========================================================================== */

window.LECTURES_DATA = [
  {
    id: 'W01',
    stage: 'STAGE I · DATA & REGRESSION',
    code: 'W01',
    titleEn: 'BDA Process (CRISP-DM) & Python Stack',
    titleZh: '商业数据分析流程与 Python 矩阵基础',
    pdf: 'resources/slides/W01_Intro_BDA.pdf',
    examTag: '基础框架',
    sections: [
      {
        titleEn: '1. Business Data Analytics & CRISP-DM',
        titleZh: '1. 商业数据分析本质与 CRISP-DM 标准闭环',
        slide: 30,
        paragraphs: [
          {
            en: 'Data Analytics is the automated discovery of useful, non-trivial patterns from historical data to drive managerial decisions (pricing, churn retention, fraud detection, inventory redistribution).',
            zh: '商业数据分析的核心是从历史数据中自动挖掘非平凡规律，直接服务于定价、客户流失挽留、反欺诈与库存调度等管理决策。'
          },
          {
            en: 'CRISP-DM (Cross-Industry Standard Process for Data Mining) follows an iterative 6-phase loop: Business Understanding → Data Understanding → Data Preparation → Modeling → Evaluation → Deployment.',
            zh: 'CRISP-DM 跨行业标准流程包含六步闭环：业务理解（先将业务问题转化为回归/分类/聚类/时序任务）→ 数据理解 → 数据准备 → 建模 → 评估 → 部署。'
          }
        ],
        table: {
          headers: ['BDA Task Type', 'Target Y', 'Representative Models in IS6400', 'Business Case'],
          rows: [
            ['Regression (Supervised)', 'Continuous number', 'OLS, Ridge, Lasso, Regression Tree', 'Airbnb log_price, Egg weekly sales'],
            ['Classification (Supervised)', 'Discrete category', 'Decision Tree, RF, AdaBoost, Stacking, SVM', 'Telecom Churn, Credit Card Fraud'],
            ['Clustering (Unsupervised)', 'None (no label)', 'K-Means, Bisecting K-Means, Hierarchical, DBSCAN', 'Customer / Social segmentation, Post office siting'],
            ['Time Series Forecasting', 'Sequential Y_t', 'SMA, SES, Holt-Winters (ETS), ARIMA/SARIMA, LSTM', 'Shampoo/Heater demand, Bitcoin price, Weather']
          ]
        }
      },
      {
        titleEn: '2. Jupyter, Pandas DataFrame & NumPy Matrix Essentials',
        titleZh: '2. Tutorial 1：DataFrame 构建与 NumPy 矩阵运算',
        slide: 49,
        paragraphs: [
          {
            en: 'In Tutorial 1, tabular records are stored in `pandas.DataFrame` (`df.loc[idx]` inserts/reads rows by label), and numeric columns convert cleanly to 2D arrays via `.to_numpy()` for linear algebra.',
            zh: 'Tutorial 1 核心：`pd.DataFrame` 用 `.loc[i]` 按索引写入或读取行；用 `.to_numpy()` 转为二维矩阵后，`.T` 求转置，`np.sum(M, axis=0)` 按列求和。'
          }
        ],
        code: `import pandas as pd, numpy as np
df = pd.DataFrame(columns=['id', 'grade', 'score'])
df.loc[0] = [101, 1, 95]
df.loc[1] = [102, 2, 100]
M = df[['score', 'grade']].to_numpy()
print(M.T)                  # Transpose: 2x2
print(np.sum(M, axis=0))    # Column sums -> [195, 3]`,
        pitfall: '提交或写代码题时注意：`axis=0` 是沿着行方向压缩（求每一列的汇总），`axis=1` 是求每一行的汇总，切勿记反。'
      }
    ]
  },

  {
    id: 'W02',
    stage: 'STAGE I · DATA & REGRESSION',
    code: 'W02',
    titleEn: 'Multivariate Regression, Gradient Descent & Regularization',
    titleZh: '多元线性回归、梯度下降与正则化',
    pdf: 'resources/slides/W02_Linear_Regression.pdf',
    examTag: '核心必考',
    sections: [
      {
        titleEn: '1. Simple & Multiple Linear Regression + Dummy Variables',
        titleZh: '1. 线性回归假设、最小二乘与哑变量解释',
        slide: 17,
        paragraphs: [
          {
            en: 'Linear Regression models $Y = \\beta_0 + \\beta_1 X_1 + \\dots + \\beta_p X_p + \\varepsilon$ assuming linearity and Gaussian errors $\\varepsilon \\sim \\mathcal{N}(0, \\sigma^2)$ (maximizing Gaussian conditional log-likelihood is equivalent to minimizing Sum of Squared Errors / MSE).',
            zh: '线性回归假设自变量与因变量线性相关且误差服从零均值正态分布；在此假设下，极大似然估计等价于最小化残差平方和（Least Sum of Squares / MSE）。'
          },
          {
            en: 'Categorical predictors with $k$ levels are encoded into $k-1$ binary dummy variables (0/1). Each dummy coefficient measures the expected shift in $Y$ relative to the omitted reference category, holding other variables constant.',
            zh: '含 $k$ 个类别的定性变量（如 Airbnb 的 `cancellation_policy`）需编码为 $k-1$ 个 0/1 哑变量，每个系数代表在其他变量不变时，相比基准组（reference group）的平均变化量。'
          }
        ],
        formula: '$$\\hat{L}(\\theta) = \\frac{1}{n}\\sum_{i=1}^{n}(y_i - \\theta^T x_i)^2, \\qquad \\theta^* = (X^T X)^{-1} X^T y$$'
      },
      {
        titleEn: '2. Gradient Descent Hand-Calculation',
        titleZh: '2. 梯度下降为什么需要 & 一步迭代手算',
        slide: 35,
        paragraphs: [
          {
            en: 'When feature dimension $p$ is very large, matrix inversion $(X^T X)^{-1}$ costs $O(np^2 + p^3)$. Gradient Descent updates parameters iteratively along the negative gradient direction.',
            zh: '当特征维度 $p$ 很大时，解析解求逆矩阵复杂度高达 $O(np^2+p^3)$；梯度下降沿负梯度方向迭代更新参数。'
          }
        ],
        formula: '$$\\theta^{(\\tau+1)} = \\theta^{(\\tau)} - \\rho\\,\\nabla J(\\theta^{(\\tau)}) \\quad\\Longrightarrow\\quad \\text{Ex (Slide 37): } y=(x+5)^2,\\; x_0=-3,\\; \\rho=0.2 \\implies x_1 = -3 - 0.2\\times 2(-3+5) = -3.8$$',
        pitfall: '手算梯度下降时先求导数 $f\'(x_0)$，注意公式中间是<b>减号</b>（往斜率反方向下山）！若 $f\'(x_0)>0$ 则 $x$ 变小；若 $f\'(x_0)<0$ 则 $x$ 变大。'
      },
      {
        titleEn: '3. Overfitting & Ridge (L2) vs Lasso (L1) Regularization',
        titleZh: '3. 欠拟合/过拟合与 Ridge、Lasso 惩罚项',
        slide: 46,
        paragraphs: [
          {
            en: 'High-degree polynomial models achieve tiny training error yet wild oscillations on new validation points (overfitting). Regularization adds a complexity penalty $\\alpha R(\\beta)$ to the MSE objective.',
            zh: '高阶多项式回归在训练集上误差极小，但在新验证集上剧烈震荡（过拟合）。正则化通过在损失函数中加入系数惩罚项来约束模型复杂度。'
          }
        ],
        table: {
          headers: ['Model', 'Objective Function', 'Effect on Coefficients', 'When to Prefer'],
          rows: [
            ['OLS (`LinearRegression`)', '$\\sum (y_i - \\hat{y}_i)^2$', 'Unconstrained; huge weights under collinearity', 'Low-dim, clean linear relation'],
            ['Ridge (`Ridge(alpha=...)`)', '$\\text{MSE} + \\alpha \\sum \\beta_j^2$', 'Shrinks weights smoothly toward 0 (never exact 0)', 'Many correlated predictors'],
            ['Lasso (`Lasso(alpha=...)`)', '$\\text{MSE} + \\alpha \\sum |\\beta_j|$', 'Forces irrelevant coefficients to exact 0', 'High-dim sparse feature selection']
          ]
        },
        code: `from sklearn.linear_model import LinearRegression, Ridge
from sklearn.metrics import mean_absolute_error, r2_score

ridge = Ridge(alpha=0.01).fit(X_train, y_train)
pred = ridge.predict(X_val)
print("MAE:", mean_absolute_error(y_val, pred), "R2:", r2_score(y_val, pred))`
      }
    ]
  },

  {
    id: 'W03',
    stage: 'STAGE I · DATA & REGRESSION',
    code: 'W03',
    titleEn: 'Data Exploration, Quality & Association Rules',
    titleZh: '数据探索、缺失/异常值与关联规则挖掘',
    pdf: 'resources/slides/W03_Data_Exploration.pdf',
    examTag: 'Sample Q1 必考',
    sections: [
      {
        titleEn: '1. Attribute Taxonomy & Data Quality Remedies',
        titleZh: '1. 属性分类（NOIR）、缺失值与异常值处理',
        slide: 8,
        paragraphs: [
          {
            en: 'Attributes fall into Nominal (distinctness only: ID, city), Ordinal (order: cancellation_policy), Interval (meaningful differences, arbitrary zero: °C, calendar date), and Ratio (true zero, ratios valid: price, accommodates, transaction amount).',
            zh: '四大属性层级：标称 Nominal（仅区分异同：ID、城市）、序数 Ordinal（有顺序无等距：取消政策）、区间 Interval（差值有意义但无绝对零点：摄氏度、评分）、比率 Ratio（有绝对零点可算倍数：价格、交易额、人数）。'
          },
          {
            en: 'Data quality issues include missing values, noise/outliers, and duplicate records. Skewness measures asymmetry (right-skewed prices have Mean > Median); Kurtosis measures tail heaviness.',
            zh: '三大数据质量问题：缺失值、噪声与异常值、重复数据。偏度 Skewness 度量对称性（右偏分布均值 > 中位数），峰度 Kurtosis 度量尾部厚重度。'
          }
        ],
        code: `# Sample Final Q1 Exact Pattern:
missing_churn = df['Churn'].isna().sum()
q1, q3 = df['LastTransaction'].quantile([0.25, 0.75])
iqr = round(q3 - q1, 2)
print(f"Missing Churn: {missing_churn}, IQR: {iqr:.2f}")`,
        pitfall: 'Correlation ≠ Causality! 且皮尔逊相关系数 $r \\in [-1, 1]$ 只能捕捉<b>线性关系</b>（哪怕 $Y=X^2$ 完全确定，在对称区间上相关系数也可为 0）。'
      },
      {
        titleEn: '2. Association Rule Mining (Market-Basket): Support, Confidence & Lift',
        titleZh: '2. 关联规则挖掘（购物篮 Market-Basket 示例、支持度/置信度/提升度）',
        slide: 36,
        paragraphs: [
          {
            en: 'Association Rule Mining discovers co-occurrence rules $X \\to Y$ ($X \\cap Y = \\emptyset$) across transaction records—classically called Market-Basket transactions where each row (TID) is one shopping basket of items. Here $X$ (antecedent) and $Y$ (consequent) are itemsets, and the arrow means co-occurrence, NOT causality.',
            zh: '关联规则挖掘（Association Rule Mining）用于从交易记录中发现“常一起出现”的组合规则 $X \\to Y$（$X$ 叫前件、$Y$ 叫后件，彼此不重叠）。最经典的入门场景就是超市收银小票——每行（TID）代表一个顾客的**购物篮（Market-Basket）**，里面装着这一单买的商品集合（Itemset）；箭头 $\\to$ 只表示**共现关系，不代表因果**。'
          },
          {
            en: 'Rule Evaluation Metrics (Slide 36 & 40 Example, $N = 5$ baskets): TID 1 `{Bread, Milk}`, TID 2 `{Bread, Diaper, Beer, Eggs}`, TID 3 `{Milk, Diaper, Beer, Coke}`, TID 4 `{Bread, Milk, Diaper, Beer}`, TID 5 `{Bread, Milk, Diaper, Coke}`. For rule `{Milk, Diaper} -> {Beer}`: support count $\\sigma(\\{\\text{Milk, Diaper, Beer}\\}) = 2$ (TID 3, 4), $\\sigma(\\{\\text{Milk, Diaper}\\}) = 3$ (TID 3, 4, 5), giving **Support** $= 2/5 = 0.40$ (overall share across all baskets) and **Confidence** $= 2/3 \\approx 0.67$ (conditional probability $P(\\text{Beer} \\mid \\text{Milk, Diaper})$).',
            zh: '**PPT 原例手算（Slide 36 & 40，共 $N=5$ 笔购物篮）**：① `{Bread, Milk}` ② `{Bread, Diaper, Beer, Eggs}` ③ `{Milk, Diaper, Beer, Coke}` ④ `{Bread, Milk, Diaper, Beer}` ⑤ `{Bread, Milk, Diaper, Coke}`。评估规则 **`{Milk, Diaper} → {Beer}`**：同时买三样的有第 3、4 单，支持度计数 $\\sigma=2$；买了左边 `{Milk, Diaper}` 的有第 3、4、5 单，$\\sigma=3$。因此 **支持度 Support** $= 2/5 = 40\\%$（全店全局占比，防小样本巧合），**置信度 Confidence** $= 2/3 \\approx 67\\%$（买了牛奶+尿布的人里顺带买啤酒的条件概率）。'
          }
        ],
        formula: '$$s(X\\to Y)=\\frac{\\sigma(X\\cup Y)}{N}, \\qquad c(X\\to Y)=\\frac{\\sigma(X\\cup Y)}{\\sigma(X)}, \\qquad \\text{Lift}(X\\to Y)=\\frac{c(X\\to Y)}{s(Y)}$$',
        table: {
          headers: ['Metric / Threshold', 'Why Needed', 'Interpretation'],
          rows: [
            ['`Support` / `minsup`', 'Filters out rare coincidences that are statistically or commercially insignificant', 'Fraction of ALL baskets containing both X and Y ($\\ge$ `minsup`)'],
            ['`Confidence` / `minconf`', 'Measures reliability of predicting Y given X is in the basket', 'Conditional probability $P(Y \\mid X) = \\sigma(X\\cup Y)/\\sigma(X)$ ($\\ge$ `minconf`)'],
            ['`Lift`', 'Detects misleading high-confidence rules when Y itself is already super popular', 'Lift > 1 positive association; Lift = 1 independent; Lift < 1 negative / substitution']
          ]
        },
        pitfall: '<b>置信度陷阱原例（PPT Slide 46–48 · Tea → Coffee）</b>：100 位顾客里有 90 人本来就买咖啡（$s(\\text{Coffee})=90\\%$）；买茶的 20 人里有 15 人买咖啡，故 $c(\\text{Tea}\\to\\text{Coffee}) = 15/20 = 75\\%$。看似很高，实则低于路人平均 90%！算提升度 $\\text{Lift} = 0.75 / 0.90 = 0.833 < 1$，说明买茶与买咖啡反而是**负相关（替代效应）**！'
      },
      {
        titleEn: '3. Multivariate Visualization Techniques',
        titleZh: '3. 多变量可视化（箱线图、散点矩阵、平行坐标）',
        slide: 63,
        paragraphs: [
          {
            en: 'Histograms inspect single-variable bin distributions; Box Plots compare medians, IQR boxes, and whiskers across groups; Scatter Plots show 2D pairwise trends; Parallel Coordinates plot high-dimensional vectors across parallel vertical axes (class separation shows as bundled ribbons).',
            zh: '直方图看单变量分布形状（受分箱数影响）；箱线图跨组对比中位数、IQR 与离群点；散点图看双变量关系；平行坐标图（Parallel Coordinates）用于高维属性同屏展示观察类别簇分离度。'
          }
        ]
      }
    ]
  },

  {
    id: 'W04',
    stage: 'STAGE II · FEATURES & UNSUPERVISED',
    code: 'W04',
    titleEn: 'Feature Selection, Impurity & PCA',
    titleZh: '特征重要性（Gini/熵）、特征选择与主成分分析',
    pdf: 'resources/slides/W04_Feature_Engineering.pdf',
    examTag: '高频手算+代码',
    sections: [
      {
        titleEn: '1. Curse of Dimensionality & Impurity Splitting (Gini vs Entropy)',
        titleZh: '1. 维度灾难与节点纯度度量（Gini 与信息增益）',
        slide: 32,
        paragraphs: [
          {
            en: 'Adding redundant or irrelevant features inflates storage/compute, dilutes distance metrics in sparse space (Curse of Dimensionality), and triggers overfitting. In Filter/Tree models, feature discriminative power is quantified by class purity after splitting.',
            zh: '冗余（如不含税价与税额）或无关特征会引发维度灾难与过拟合。可通过分裂后的子节点纯度（Gini 指数或信息熵增益）衡量特征重要性。'
          }
        ],
        formula: '$$\\text{Gini}(t)=1-\\sum_j p(j|t)^2,\\quad \\text{Gini}_{\\text{split}}=\\sum_{i=1}^k \\frac{n_i}{n}\\text{Gini}(t_i); \\qquad \\text{Gain}=H(p)-\\sum_{i=1}^k \\frac{n_i}{n}H(t_i)$$',
        pitfall: 'In-class Quiz (Slide 44)：父节点 150 个样本分为 Set 1 (Setosa=50, Non=10, $n_1=60$) 与 Set 2 (Setosa=0, Non=90, $n_2=90$)。$\\text{Gini}(\\text{Set 1})=1-(5/6)^2-(1/6)^2=10/36=0.278$，$\\text{Gini}(\\text{Set 2})=0$，加权 $\\text{Gini}_{\\text{split}}=\\frac{60}{150}\\times 0.278 + \\frac{90}{150}\\times 0 = 0.111$！'
      },
      {
        titleEn: '2. Filter vs Wrapper Models (SelectKBest, SFS, RFE)',
        titleZh: '2. Filter 过滤式 vs Wrapper 包裹式代码对照',
        slide: 50,
        table: {
          headers: ['Paradigm', 'Mechanism', 'Pros / Cons', 'sklearn Tools'],
          rows: [
            ['Filter Model', 'Scores features independently of ML model via data statistics (χ², ANOVA F, impurity)', 'Fast, scalable, no algorithm bias; ignores feature interactions with target classifier', '`SelectKBest(chi2 / f_classif / f_regression, k=2)`'],
            ['Wrapper Model', 'Uses a predetermined estimator & cross-validation accuracy to search subsets greedily', 'Higher predictive accuracy for chosen model; computationally expensive', '`SequentialFeatureSelector` (forward/backward), `RFE`']
          ]
        },
        code: `from sklearn.feature_selection import SelectKBest, f_classif, SequentialFeatureSelector, RFE
# 1) Filter: ANOVA F-test
sel1 = SelectKBest(f_classif, k=2).fit(X, y)
print(X.columns[sel1.get_support()])

# 2) Wrapper: Greedy forward selection with 5-fold CV
sfs = SequentialFeatureSelector(knn, n_features_to_select=2, direction='forward', cv=5).fit(X, y)`
      },
      {
        titleEn: '3. Feature Reduction: Principal Component Analysis (PCA)',
        titleZh: '3. 特征降维 PCA 的四大数学性质',
        slide: 65,
        paragraphs: [
          {
            en: 'Unlike Feature Selection (which picks a discrete subset of original columns), PCA maps $d$-dimensional data $D$ onto $k \\ll d$ orthogonal axes $D\' = D U_k$ using eigenvectors of covariance matrix $S$.',
            zh: '特征选择只挑原始特征子集；而特征降维 PCA 用<b>所有原始特征的线性组合</b>构造新正交坐标轴 $D\'=DU_k$。'
          },
          {
            en: 'Four core properties of PCs (Slide 65): (1) Any pair of distinct PCs has zero covariance; (2) Ordered by variance captured; (3) PC1 captures maximum possible variance; (4) Each subsequent PC captures maximum remaining orthogonal variance.',
            zh: 'PCA 四大必背性质：① 不同主成分间协方差为 0（正交去相关）；② 按解释方差从大到小排序；③ 第一主成分捕获最大方差；④ 后续主成分依次捕获剩余最大方差。注意非线性环形数据需用 Kernel PCA 或 LDA（有监督）。'
          }
        ]
      }
    ]
  },

  {
    id: 'W05',
    stage: 'STAGE II · FEATURES & UNSUPERVISED',
    code: 'W05',
    titleEn: 'Clustering: K-Means, Bisecting, Hierarchical & DBSCAN',
    titleZh: '聚类分析：划分式、层次式与密度聚类',
    pdf: 'resources/slides/W05_Clustering.pdf',
    examTag: '算法对比高频',
    sections: [
      {
        titleEn: '1. Similarity, Normalization & K-Means Variants',
        titleZh: '1. 欧氏距离归一化、K-Means 局限与 Bisecting K-Means',
        slide: 20,
        paragraphs: [
          {
            en: 'Euclidean distance $d(x,y)=\\sqrt{\\sum_k (x_k-y_k)^2}$ is dominated by large-scale attributes (e.g., Income in $10,000s vs Age in years), making attribute normalization (`StandardScaler`) mandatory before clustering.',
            zh: '欧氏距离会被量纲大的特征（如收入 vs 年龄）完全主导，因此聚类前<b>必须做特征标准化</b>。'
          },
          {
            en: 'Standard K-Means minimizes within-cluster SSE iteratively, but fails on differing cluster sizes, differing densities, non-globular shapes, and bad initial centroids. K-Means++ spreads initial centroids smartly; Bisecting K-Means splits clusters top-down.',
            zh: '普通 K-Means 在簇大小悬殊、密度不同、非球形（弯月/细长）以及坏初始点上表现差。K-Means++ 优化初始质心采样；Bisecting K-Means 自顶向下每次选一个簇一分为二直到得到 $K$ 个簇，对初始化更稳健。'
          }
        ]
      },
      {
        titleEn: '2. Agglomerative Hierarchical Clustering & Linkage Selection',
        titleZh: '2. 凝聚层次聚类距离更新与四种 Linkage 形状法则',
        slide: 45,
        paragraphs: [
          {
            en: 'Agglomerative clustering starts with every point as a singleton cluster, merges the two closest clusters using a proximity matrix, and repeats until one root remains (dendrogram can be cut at any level without pre-fixing $K$).',
            zh: '凝聚层次聚类（底向上）从每个点独立成簇开始，反复合并距离最近的两个簇并更新距离矩阵，无需预先指定 $K$（在树状图任意高度横切即可）。'
          }
        ],
        table: {
          headers: ['Linkage Method', 'Inter-Cluster Distance Definition', 'Best Data Shape & Caveat (W05 Assignment Q4)'],
          rows: [
            ['Single Link (`MIN`)', 'Shortest distance between any pair of points across two clusters', 'Best for non-convex, curved, connected shapes (Moons); sensitive to noise/chaining'],
            ['Complete Link (`MAX`)', 'Longest distance between any pair of points across two clusters', 'Finds compact equal-diameter globular clusters; breaks large clusters, less susceptible to noise'],
            ['Group Average', 'Average pairwise distance across all pairs in $C_i \\times C_j$', 'Robust compromise for anisotropic / general clusters'],
            ["Ward's Method", 'Increase in total within-cluster SSE upon merging', 'Best rule-of-thumb default for isotropic spherical / Gaussian Blobs']
          ]
        }
      },
      {
        titleEn: '3. DBSCAN: Core, Border & Noise Points',
        titleZh: '3. DBSCAN 密度聚类三类点定义与调参',
        slide: 62,
        paragraphs: [
          {
            en: 'Given radius $\\varepsilon$ (`eps`) and density threshold `MinPts` (`min_samples`): a Core point has $\\ge \\text{MinPts}$ points inside its $\\varepsilon$-neighborhood; a Border point has $< \\text{MinPts}$ neighbors itself but falls within the $\\varepsilon$-neighborhood of a Core point; any other point is Noise (`label = -1`).',
            zh: '给定半径 `eps` 与阈值 `MinPts`：邻域内点数 $\\ge \\text{MinPts}$ 为<b>核心点 Core</b>；自身不足但落在某核心点邻域内为<b>边界点 Border</b>；其余全归为<b>噪声点 Noise（标签 `-1`）</b>。'
          }
        ],
        code: `from sklearn.cluster import KMeans, BisectingKMeans, DBSCAN
db = DBSCAN(eps=0.5, min_samples=5).fit(X)
print("Noise count:", (db.labels_ == -1).sum())`
      }
    ]
  },

  {
    id: 'W07',
    stage: 'STAGE III · SUPERVISED & ENSEMBLES',
    code: 'W07',
    titleEn: 'Decision Trees, Ensemble Learning, SVM & Class Imbalance',
    titleZh: '决策树、四大集成学习、SVM 与类别不平衡代价矩阵',
    pdf: 'resources/slides/W07_Classification.pdf',
    examTag: 'Sample P3 重中之重',
    sections: [
      {
        titleEn: '1. Decision Tree Induction & Axis-Parallel Boundaries',
        titleZh: '1. Hunt 算法、决策树优缺点与斜边界局限',
        slide: 16,
        paragraphs: [
          {
            en: "Hunt's Algorithm recursively partitions training records $D_t$ using the attribute test that best improves purity. Advantages: inexpensive to construct, extremely fast inference, handles redundant attributes, interpretable rules. Limitation: single-attribute tests create axis-parallel staircase boundaries that struggle with diagonal linear relations $x_1 + x_2 > c$.",
            zh: '决策树通过贪心递归划分特征空间。优点：构建与预测极快、无需标准化、可解释性强；局限：单属性切分只能产生平行于坐标轴的阶梯状决策边界，拟合斜向边界效率低，且深树极易过拟合噪声。'
          }
        ]
      },
      {
        titleEn: '2. Ensemble Learning: Bagging, Random Forest, AdaBoost & Stacking',
        titleZh: '2. 为什么集成有效 & Bagging / RF / AdaBoost / Stacking 手算推理',
        slide: 28,
        paragraphs: [
          {
            en: 'If 25 independent base classifiers each have error rate $\\varepsilon = 0.35$, majority voting fails only if $\\ge 13$ classifiers err simultaneously: $\\sum_{i=13}^{25}\\binom{25}{i}0.35^i 0.65^{25-i} = 0.06$ (error drops from 35% to 6%!). Base classifiers must be both accurate ($\\varepsilon < 0.5$) and diverse.',
            zh: '集成学习数学直觉（Slide 28）：25 个错误率 35% 的独立分类器做多数投票，同时错 13 个以上的概率仅为 6%！核心前提是基分类器优于随机猜测且具有多样性。'
          }
        ],
        formula: '$$\\text{Stacking Inference (Slide 53): } \\text{logit} = \\beta_0 + \\beta_1 P_{\\text{LR}} + \\beta_2 P_{\\text{Tree}}, \\qquad P(y=1) = \\frac{1}{1 + e^{-\\text{logit}}}$$',
        pitfall: 'Stacking 手算题（Slide 52–53）：把一阶段各基模型预测概率代入二阶段 Meta 逻辑回归方程算出 `logit`，再过 Sigmoid $\\frac{1}{1+e^{-\\text{logit}}}$ 得到最终概率（`logit > 0` 即 $P > 0.5$ 判为类别 1）！'
      },
      {
        titleEn: '3. Support Vector Machines (SVM)',
        titleZh: '3. SVM 最大间隔与非线性核技巧',
        slide: 60,
        paragraphs: [
          {
            en: 'Among infinitely many separating hyperplanes $w\\cdot x + b = 0$, SVM selects the unique hyperplane maximizing geometric margin $2/\\|w\\|$ (convex quadratic optimization -> global optimum guaranteed, unlike neural nets with local minima). Nonlinear data is mapped via Kernel Trick $K(x_i,x_j)=\\phi(x_i)\\cdot\\phi(x_j)$.',
            zh: 'SVM 在无数条分界线中找几何间隔 $2/\\|w\\|$ 最大的一条；因为是凸优化问题，保证全局最优解（无局部极小值困扰），且边界只由少量支持向量决定。'
          }
        ]
      },
      {
        titleEn: '4. Class Imbalance, Confusion Matrix & Cost-Sensitive Classification',
        titleZh: '4. 欺诈检测准确率陷阱、代价矩阵与代价敏感阈值',
        slide: 78,
        paragraphs: [
          {
            en: 'When only 1 in 1,000 bank transactions is fraudulent, predicting everything as "normal" yields 99.9% Accuracy yet detects 0% of frauds! Evaluate with Precision, Recall ($TP/(TP+FN)$), F1-measure, and Cost Matrix $C(i,j)$.',
            zh: '千分之一的银行欺诈场景下，全猜正常的傻瓜分类器准确率高达 99.9%，但召回率 Recall 为 0！在漏检代价极高的场景下，准确率更高不代表总成本更低（Slide 85：80% 准确率模型 M1 总成本 3910 优于 90% 准确率模型 M2 的 4255）。'
          }
        ],
        formula: '$$\\text{Total Cost} = \\sum_{i,j} f(i,j) C(i,j); \\qquad \\text{Classify } x \\text{ as } + \\iff p(+|x)C(+,+) + p(-|x)C(-,+) < p(+|x)C(+,-) + p(-|x)C(-,-)$$'
      }
    ]
  },

  {
    id: 'W08',
    stage: 'STAGE IV · TIME SERIES & DEEP LEARNING',
    code: 'W08',
    titleEn: 'Time Series I: Smoothing, ETS & Trend Regression',
    titleZh: '时间序列 I：移动平均、指数平滑、ETS 与趋势回归',
    pdf: 'resources/slides/W08_Time_Series_I.pdf',
    examTag: '手算+选型必考',
    sections: [
      {
        titleEn: '1. Four Time-Series Components & Smoothing Methods',
        titleZh: '1. 时序分解（趋势/季节/周期/随机）与 SMA / SES 手算',
        slide: 22,
        paragraphs: [
          {
            en: 'Time series exhibit Level, Trend (long-term up/down), Seasonality (fixed calendar period: monthly 12, quarterly 4), Cyclical fluctuations (irregular business cycles), and Random noise.',
            zh: '时间序列包含长期趋势 Trend、固定日历周期的季节性 Seasonality（如月度 12、季度 4）、无固定周期的经济波动 Cyclical 与随机噪声。'
          },
          {
            en: 'Simple Moving Average (window $m$) averages the most recent $m$ observations (smaller $m$ tracks rapid shifts closely; larger $m$ smooths noise heavily). Simple Exponential Smoothing (SES) decays past weights exponentially via $\\alpha \\in (0,1)$.',
            zh: '简单移动平均 SMA 取最近 $m$ 期均值（窗口 $m$ 越小反应越灵敏，越大越平滑但滞后）；简单指数平滑 SES 用平滑系数 $\\alpha$ 让历史权重指数衰减，$\\alpha$ 越大对近期变化越敏感。'
          }
        ],
        formula: '$$F_{t+1} = L_t = (1-\\alpha)L_{t-1} + \\alpha Y_t = L_{t-1} + \\alpha(Y_t - L_{t-1}), \\qquad L_1 = Y_1$$'
      },
      {
        titleEn: '2. Double Moving Average, Holt-Linear & Holt-Winters (ETS)',
        titleZh: '2. 双重移动平均与 ETS (Error, Trend, Seasonality) 家族对照',
        slide: 37,
        table: {
          headers: ['Method', 'ETS Code', 'Trend?', 'Seasonality?', 'statsmodels Call'],
          rows: [
            ['Simple Exponential Smoothing (SES)', '`ETS(A, N, N)`', 'No', 'No', "`ETSModel(y, error='add')`"],
            ['Double Moving Avg / Holt-Linear', '`ETS(A, A, N)`', 'Yes (linear)', 'No', "`ETSModel(y, trend='add')`"],
            ['Damped Trend Holt', '`ETS(A, Ad, N)`', 'Yes (damped)', 'No', "`ETSModel(y, trend='add', damped_trend=True)`"],
            ['Holt-Winters Seasonal', '`ETS(A, A, A)`', 'Yes', 'Yes (period m)', "`ETSModel(y, trend='add', seasonal='add', seasonal_periods=12)`"]
          ]
        }
      },
      {
        titleEn: '3. Linear vs Exponential Trend Regression & Lagged Features',
        titleZh: '3. 线性趋势 vs 指数趋势对数线性化 & sklearn 滞后特征',
        slide: 41,
        paragraphs: [
          {
            en: 'Linear trend $Y_t = a + b t + e_t$ assumes constant absolute change $b$ per period. Exponential trend $Y_t = c e^{bt} u_t$ assumes constant percentage growth per period: linearize via $\\ln(Y_t) = a + b t + e_t$, where $b \\approx$ percentage growth rate (e.g., $b=0.05 \\implies \\approx 5\\%$ growth/period).',
            zh: '每期增长固定数额用线性趋势 $Y_t=a+bt$；每期按固定百分比增长用指数趋势，两边取自然对数化为 $\\ln(Y_t)=a+bt$，斜率 $b=0.05$ 直接解读为每期约增长 $5\\%$！在 `sklearn` 中可通过构造滞后列 $Y_{t-1}, Y_{t-2}$ 与月份 One-Hot 哑变量做时序回归。'
          }
        ]
      }
    ]
  },

  {
    id: 'W09',
    stage: 'STAGE IV · TIME SERIES & DEEP LEARNING',
    code: 'W09',
    titleEn: 'Time Series II: Stationarity, ACF/PACF & ARIMA/SARIMA',
    titleZh: '时间序列 II：平稳性检验、ACF/PACF 定阶与 ARIMA 流水线',
    pdf: 'resources/slides/W09_Time_Series_II.pdf',
    examTag: 'Sample Q5 必考',
    sections: [
      {
        titleEn: '1. Random Walk, Stationarity & 3-Step Stabilization Pipeline',
        titleZh: '1. 随机游走、平稳性定义与三步平稳化改造',
        slide: 31,
        paragraphs: [
          {
            en: 'A stationary series has constant mean, constant variance, and time-invariant autocorrelation (no trend, no seasonality). Random walk $Y_t = Y_{t-1} + m + e_t$ is non-stationary, whereas its first difference $\\Delta Y_t = Y_t - Y_{t-1} = m + e_t$ IS stationary!',
            zh: '平稳序列要求均值恒定、方差恒定、无趋势无季节波动。像比特币收盘价这类随机游走序列 $Y_t=Y_{t-1}+m+e_t$ 本身非平稳，做一阶差分 $\\Delta Y_t = Y_t - Y_{t-1}$ 后即可退趋势变为平稳序列！'
          },
          {
            en: 'Standard stabilization pipeline (Slide 34 & Tutorial 9): (a) Box-Cox transform to stabilize growing variance → (b) Deseasonalize (subtract monthly mean or seasonal lag-$m$ difference) → (c) First-order differencing `.diff(1)` to remove trend → verify with KPSS test (`H0`: stationary).',
            zh: 'Tutorial 9 标准三步平稳化：(a) 振幅随时间变大先做 <b>Box-Cox 变换</b>稳方差 → (b) 减月均值或做季节差分 $\\text{diff}(12)$ <b>去季节性</b> → (c) 做一阶差分 $\\text{diff}(1)$ <b>去趋势</b> → 用 KPSS 检验确认（$p > 0.05$ 不拒绝平稳原假设）。'
          }
        ]
      },
      {
        titleEn: '2. AR(p), MA(q), ARIMA(p,d,q) & PACF/ACF Identification',
        titleZh: '2. PACF 与 ACF 读图定阶铁律与 SARIMA 代码',
        slide: 27,
        table: {
          headers: ['Component', 'Equation Term', 'Order Selection Plot', 'Key Special Cases'],
          rows: [
            ['AR($p$) Auto-Regressive', '$\\varphi_1 y_{t-1} + \\dots + \\varphi_p y_{t-p}$', 'Use **PACF** plot (lag where partial correlation cuts off)', '$\\varphi=0$: white noise; $\\varphi=1,c=0$: random walk'],
            ['I($d$) Integrated', '$y\'_t = \\Delta^d y_t$ ($d$-th difference)', 'Number of differences to remove trend ($d=0,1,2$)', '$d=1 \\implies y_t - y_{t-1}$'],
            ['MA($q$) Moving Average', '$\\theta_1 \\varepsilon_{t-1} + \\dots + \\theta_q \\varepsilon_{t-q}$', 'Use **ACF** plot (lag where autocorrelation cuts off)', 'Regresses on past forecast ERRORS, not raw Y!'],
            ['Seasonal $(P,D,Q)_m$', 'Lag-$m$ seasonal AR/Diff/MA', 'Inspect lag-$m$ spikes on PACF/ACF ($m=12$ monthly, $4$ quarterly)', '`seasonal_order=(P, D, Q, 12)`']
          ]
        },
        code: `from statsmodels.tsa.arima.model import ARIMA
# Non-seasonal ARIMA(2,1,1)
fit1 = ARIMA(train_series, order=(2, 1, 1)).fit()
fc1 = fit1.forecast(5)

# Seasonal ARIMA(2,1,1)(1,0,3,12) on Box-Cox series
fit2 = ARIMA(train_bc, order=(2, 1, 1), seasonal_order=(1, 0, 3, 12)).fit()
fc2 = fit2.forecast(12)`,
        pitfall: '切记Simpler model is preferred（奥卡姆剃刀）：当 PACF 在 lag 2 显著截尾、高阶偶有微弱毛刺时，优先选简洁阶数 $p=2$ 以防过拟合！'
      }
    ]
  },

  {
    id: 'W10',
    stage: 'STAGE IV · TIME SERIES & DEEP LEARNING',
    code: 'W10',
    titleEn: 'Deep Learning: ANN, RNN/LSTM, Text & CNN Image Mining',
    titleZh: '深度学习：多层神经网络、序列 RNN/LSTM 与图像 CNN',
    pdf: 'resources/slides/W10_Deep_Learning.pdf',
    examTag: '结构与参数辨析',
    sections: [
      {
        titleEn: '1. Perceptron vs Multi-Layer Feed-Forward ANN',
        titleZh: '1. 感知机、XOR 非线性瓶颈、激活函数与反向传播',
        slide: 17,
        paragraphs: [
          {
            en: 'A single Perceptron computes $g(w^T x + b)$ and can represent linear Boolean gates (AND, OR), but CANNOT separate XOR. Adding hidden layers with nonlinear activation functions enables learning complex hierarchical representations via Backpropagation + Gradient Descent.',
            zh: '单层感知机本质是线性分类器，能解 AND/OR 但解不了非线性可分的 XOR 问题。引入隐藏层与非线性激活函数后，通过反向传播（Backpropagation）计算梯度即可拟合复杂特征。'
          },
          {
            en: 'Architecture checklist (Slide 46, 28×28 digit recognition): Input dimension = $28\\times 28 = 784$; Hidden layers with `ReLU` ($\\max(0,z)$); Output layer = 10 nodes with `Softmax` producing class probabilities $(p_0,\\dots,p_9)$, predicting $\\arg\\max_j p_j$. Note ANN cost surface is non-convex (has local optima) and overfits if overly large.',
            zh: '28×28 手写数字分类五要素：输入层维度 784 → 隐藏层层数与节点数 → 隐藏层激活 `ReLU`、输出层 10 节点激活 `Softmax` → 交叉熵损失 + 正则化。注意神经网络目标函数非凸，可能陷入局部最优。'
          }
        ]
      },
      {
        titleEn: '2. Sequence Modeling: Vanilla RNN vs LSTM & Text Representation',
        titleZh: '2. 序列循环网络 RNN 梯度消失、LSTM 门控与文本词频矩阵',
        slide: 64,
        paragraphs: [
          {
            en: 'Feed-forward nets assume static independent inputs. RNNs introduce recurrent hidden state $h_t = f(W h_{t-1} + U x_t)$ (unrolled as a DAG across time steps) supporting one-to-many (image captioning), many-to-one (sentiment classification), and many-to-many (translation).',
            zh: '前馈网络输入输出固定且无时间记忆；RNN 引入隐藏状态循环传递 $h_{t-1}\\to h_t$，支持序列到情感（多对一）、图像到描述（一对多）、机器翻译（多对多）。'
          },
          {
            en: 'Problem of Vanilla RNN: suffers from vanishing gradients and forgets distant history. LSTM (Long Short-Term Memory) introduces cell state memory regulated by Sigmoid $[0,1]$ gates (forget, input, output gates). For Text Mining, documents map to a Document-Term Frequency Matrix after word segmentation / tokenization.',
            zh: '普通 RNN 痛点：长序列出现<b>梯度消失</b>，遗忘早期关键信息。<b>LSTM</b> 用 Sigmoid $(0\\sim 1)$ 门控决定遗忘和写入多少长期记忆。文本挖掘核心表示：分词后构建<b>文档-词项频次矩阵（Document-Term Matrix）</b>。'
          }
        ]
      },
      {
        titleEn: '3. Image Mining: Why CNN Beats Traditional ML & Flatten-ANN',
        titleZh: '3. 为什么图像分类必须用 CNN（卷积+池化+全连接）',
        slide: 121,
        table: {
          headers: ['Approach on Images', 'Fatal Drawback / Advantage', 'Trainable Parameters'],
          rows: [
            ['Traditional ML (PCA + SVM)', 'Relies on handcrafted features; ignores 2D spatial structure & local edges/textures', 'N/A'],
            ['Dense ANN on flattened pixels', 'Destroys spatial neighborhood locality; parameter explosion on high-res images, severe overfitting', 'Huge ($H \\times W \\times C \\times N_{\\text{hidden}}$)'],
            ['CNN (`Conv -> ReLU -> MaxPool -> Flatten -> FC`)', 'Automatically learns translation-invariant local features (edges -> parts -> objects) via shared small kernels', 'ONLY **CONV** & **Fully Connected** layers have parameters!']
          ]
        }
      }
    ]
  },

  {
    id: 'W11',
    stage: 'STAGE V · MODEL ASSESSMENT & SELECTION',
    code: 'W11',
    titleEn: 'Model Assessment, Pruning, CV, Rolling Forecast & A/B Test',
    titleZh: '模型评估总纲：ROC、悲观误差剪枝、嵌套 CV、滚动预测与 A/B 测试',
    pdf: 'resources/slides/W11_Model_Assessment.pdf',
    examTag: '压轴大题核心',
    sections: [
      {
        titleEn: '1. ROC Curve, AUC & Continuous Error Measures',
        titleZh: '1. ROC/AUC 判读与连续预测误差指标',
        slide: 15,
        paragraphs: [
          {
            en: 'ROC plots TPR (Recall/Sensitivity, Y-axis) against FPR ($FP/(FP+TN)$, X-axis) across decision thresholds. Diagonal = random guess ($\\text{AUC}=0.5$); top-left corner = ideal ($\\text{AUC}=1.0$). Crucially, ROC is invariant to class skew, making it ideal for rare-event detection.',
            zh: 'ROC 曲线纵轴为 TPR（即 Recall），横轴为 FPR（假阳率）。对角线代表随机瞎猜（$\\text{AUC}=0.5$），越靠近<b>左上角</b>越好（理想 $\\text{AUC}=1$）；若两条 ROC 交叉，则没有任何一个模型在所有假阳率区间通吃（小 FPR 看左段更高的模型）。ROC 不依赖类别比例，极适合罕见事件评估。'
          }
        ]
      },
      {
        titleEn: '2. Decision Tree Complexity: Pessimistic Error & Pre/Post-Pruning',
        titleZh: '2. 决策树复杂度惩罚：悲观误差手算与前后剪枝',
        slide: 60,
        paragraphs: [
          {
            en: 'Training error alone always favors the deepest tree ($E_{\\text{train}} \\to 0$). Pessimistic Error adds a complexity penalty $W$ per leaf node $k$ over $N_{\\text{train}}$ training records. In Post-Pruning, grow the full tree first, then trim subtrees bottom-up whenever pruning reduces (or matches) pessimistic/validation generalization error.',
            zh: '只看训练误差永远会选最深过拟合树。悲观误差（Pessimistic Error）给每个叶节点加复杂度惩罚 $W$。后剪枝（Post-pruning）先长出完整树，再自底向上考察子树：若剪成多数类叶节点后悲观误差或验证误差更低，则执行剪枝！'
          }
        ],
        formula: '$$e_{\\text{gen}}(T) = \\text{err}(T) + W\\frac{k}{N_{\\text{train}}} = \\frac{E_{\\text{train}} + W\\cdot k}{N_{\\text{train}}}$$',
        pitfall: '仔细审题看清每个叶节点的惩罚值 $W$！课堂 Slide 61 & Sample Final Problem 3 给的是 $W=1$；课堂 Slide 64 举例给的是 $W=0.5$。千万按题目指定的 penalty 值代入！'
      },
      {
        titleEn: '3. Hold-Out, K-Fold CV, Nested CV & Rolling Forecasting',
        titleZh: '3. 交叉验证、嵌套 CV 与时间序列滚动预测设计',
        slide: 33,
        table: {
          headers: ['Validation Strategy', 'How It Splits Data', 'Target Scenario & Strict Rule'],
          rows: [
            ['3-Way Hold-Out', 'Train (fit weights) / Validation (pick hyperparameter λ) / Test (final report once)', 'Large i.i.d. datasets'],
            ['K-Fold Cross-Validation', 'Partition into K equal folds; rotate each fold as validation, average K errors & std', 'Moderate i.i.d. datasets (`cross_val_score`)'],
            ['Nested Cross-Validation', 'Inner CV tunes hyperparameters (`GridSearchCV`); Outer CV evaluates generalization', 'Simultaneous model selection + unbiased performance estimation'],
            ['Rolling Forecasting', 'Train on $[1..t]$, predict $t+1$ (or $t+1..t+h$), step $t \\leftarrow t+1$ chronologically', '**Mandatory for Time Series** (prevents future-to-past leakage)']
          ]
        }
      },
      {
        titleEn: '4. 6-Step A/B Testing & Unsupervised + Supervised Pipeline',
        titleZh: '4. 商业落地：A/B 测试六步框架与“先聚类分群、再监督预测”组合拳',
        slide: 76,
        paragraphs: [
          {
            en: 'A/B Testing 6-Step Framework (Slides 76–81): (1) Define tracked KPI & tested variation → (2) Formulate hypothesis (why treatment > control) → (3) Identify key variables affecting KPI → (4) Run randomized experiment (T-test / DID) → (5) Test statistical significance of KPI difference → (6) Conclude deployment decision.',
            zh: 'A/B 测试六步标准答题框架：① 明确核心 KPI 与测试变体 → ② 提出实验组优于对照组的假设与原因 → ③ 识别影响 KPI 的关键变量 → ④ 运行随机对照实验（如 T-test / DID 双重差分）→ ⑤ 检验两组 KPI 差异的统计显著性 → ⑥ 得出上线结论。'
          },
          {
            en: 'Combined BDA Solution (Slides 83–84): First run Unsupervised Clustering to segment heterogeneous customers into homogeneous groups, then train tailored Supervised Regression/Classification models per segment and validate business lift via A/B testing.',
            zh: '综合业务方案设计（Slide 83–84 压轴思想）：先用<b>无监督聚类</b>做客户分群（Customer Segmentation），再针对不同客群分别训练<b>有监督预测模型</b>，最后通过 <b>A/B 测试</b>验证业务收益提升。'
          }
        ]
      }
    ]
  }
];
