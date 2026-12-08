/* ==========================================================================
   PART 1 · 底层「其宗」原子积木速查 (ATOMIC BUILDING BLOCKS)
   First-screen reference for open-book / hybrid exam:
   Every card gives: Exact Formula/Symbol Definition + 1-3 Line Minimal Python
   Syntax + Toy Input/Output + 10-second Exam Decision Rule.
   ========================================================================== */

window.ATOM_CATEGORIES = [
  { id: 'all',     label: '全部' },
  { id: 'eda',     label: '数据 · 预处理' },
  { id: 'feat',    label: '特征 · 降维' },
  { id: 'reg',     label: '回归 · 正则' },
  { id: 'clf',     label: '分类 · 集成' },
  { id: 'cluster', label: '聚类 · 关联' },
  { id: 'ts',      label: '时序 · ARIMA' },
  { id: 'dl',      label: '深度 · CNN/RNN' },
  { id: 'eval',    label: '评估 · 剪枝' }
];

window.ATOM_CARDS = [
  /* -------------------- 1. EDA & PREPROCESSING -------------------- */
  {
    id: 'AT-01',
    cat: 'eda',
    week: 'W03',
    titleEn: 'Attribute Types (NOIR) & Asymmetric Binary',
    titleZh: '四大属性类型与非对称二元属性',
    formula: '$$\\text{Nominal } (=,\\neq) \\subset \\text{Ordinal } (<,>) \\subset \\text{Interval } (+,-) \\subset \\text{Ratio } (\\times,\\div,\\text{ true }0)$$',
    code: `# Quick dtype & unique check in Pandas
df.dtypes
df.nunique()`,
    inputEx: 'ID, Zip, City | Policy(flex<mod<strict) | Temp(°C), Rating | Price, Count',
    outputEx: 'Nominal | Ordinal | Interval (0°C≠no heat) | Ratio (0=none, ratios valid)',
    cueEn: 'Asymmetric Binary: only presence (1) matters (e.g., fraud=1, medical test+, market-basket item bought). Symmetric: both 0/1 equally important (gender).',
    cueZh: '<b>要点</b>：有绝对零点且能说“2倍”才是 Ratio（金额/人数/次数）；摄氏温度与日期无绝对零点是 Interval；邮编/ID 数字无大小意义是 Nominal。'
  },
  {
    id: 'AT-02',
    cat: 'eda',
    week: 'W03',
    titleEn: 'Missing Values Count & Imputation Methods',
    titleZh: '缺失值统计与缺失值处理',
    formula: '$$N_{\\text{missing}}(X) = \\sum_{i=1}^{n} \\mathbb{I}(x_i = \\text{NaN})$$',
    code: `n_miss = df['Churn'].isna().sum()          # 1) Count missing rows in column
df_clean = df.dropna(subset=['Churn'])      # Method A: Drop rows (if target/small %)
df['Age'] = df['Age'].fillna(df['Age'].median()) # Method B: Median/Mean/Mode fill`,
    inputEx: "df['Churn'] = ['Yes', NaN, 'No', NaN]",
    outputEx: 'n_miss = 2 | Numeric skewed -> median; Categorical -> mode / SimpleImputer / KNNImputer',
    cueEn: 'Sample Final Q1(1): Always give TWO methods — (1) Deletion (`dropna`) when missing is tiny or on target label; (2) Imputation (mean/median for numeric, mode for categorical, or `KNNImputer`).',
    cueZh: '<b>要点</b>：统计某列缺失行数用 `df["Col"].isna().sum()`；答两种处理方法写：① 删除缺失行 `dropna`；② 插补（数值用中位数/均值，类别用众数，或 `KNNImputer`）。'
  },
  {
    id: 'AT-03',
    cat: 'eda',
    week: 'W03',
    titleEn: 'Quartiles, IQR & Outlier Fences',
    titleZh: '四分位距 IQR 与异常值边界（Z-score 对比）',
    formula: '$$\\text{IQR} = Q_3 - Q_1 = P_{75} - P_{25}, \\quad \\text{Outlier} \\notin [Q_1 - 1.5\\text{IQR},\\; Q_3 + 1.5\\text{IQR}]$$',
    code: `q1, q3 = df['LastTransaction'].quantile([0.25, 0.75])
iqr = q3 - q1
outliers = df[(df['LastTransaction'] < q1 - 1.5*iqr) | (df['LastTransaction'] > q3 + 1.5*iqr)]`,
    inputEx: 'Sorted: [10, 20, 30, 40, 50, 60, 200] -> Q1=25, Q3=55',
    outputEx: 'IQR = 30.00 | Upper fence = 55 + 45 = 100 -> 200 is outlier',
    cueEn: 'IQR & Median are robust to skewed distributions/extreme outliers; Mean, Std & Z-score (|z|>3) assume near-normal symmetry.',
    cueZh: '<b>要点</b>：偏态数据（如房价、交易额）必选 `IQR` + `RobustScaler`，绝不用受极值拉偏的均值/标准差。保留两位小数：`round(iqr, 2)`。'
  },
  {
    id: 'AT-04',
    cat: 'eda',
    week: 'W01',
    titleEn: 'Pandas GroupBy, Filtering & NumPy Matrix Ops',
    titleZh: 'Pandas 条件筛选、分组聚合与 NumPy 矩阵转置',
    formula: '$$A \\in \\mathbb{R}^{n\\times p} \\implies A^T \\in \\mathbb{R}^{p\\times n}, \\quad \\text{col sum} = \\sum_{i=1}^n A_{ij}$$',
    code: `sub = df[df['Churn'] == 'Yes']
grp = df.groupby('Payment Method')['LastTransaction'].agg(['count', 'mean', 'median'])
M = df[['score', 'grade']].to_numpy(); print(M.T, np.sum(M, axis=0))`,
    inputEx: 'M = [[95, 1], [100, 2]]',
    outputEx: 'M.T = [[95, 100], [1, 2]] | axis=0 (按列求和) -> [195, 3]',
    cueEn: 'axis=0 collapses rows (column totals); axis=1 collapses columns (row totals). Fit scalers ONLY on training split!',
    cueZh: '<b>注</b>：`axis=0` 是跨行算出每列总和；所有 `StandardScaler` / `OneHotEncoder` 必须只在 `X_train` 上 `fit_transform`，在 `X_test` 上只 `transform`（防数据泄露）。'
  },
  {
    id: 'AT-05',
    cat: 'eda',
    week: 'W02',
    titleEn: 'Scaling & One-Hot Dummy Encoding',
    titleZh: '标准化与类别哑变量编码',
    formula: '$$z = \\frac{x - \\mu_{\\text{train}}}{\\sigma_{\\text{train}}}, \\quad x_{\\text{robust}} = \\frac{x - \\text{ median}}{\\text{IQR}}$$',
    code: `from sklearn.preprocessing import StandardScaler, OneHotEncoder
X_tr_s = StandardScaler().fit_transform(X_train)
X_cat = pd.get_dummies(df[['city', 'policy']], drop_first=True)`,
    inputEx: "policy in {'flex','mod','strict'} (k=3 categories)",
    outputEx: 'k-1 = 2 dummy columns (reference baseline absorbed in intercept β0)',
    cueEn: 'Required before KNN, SVM, K-Means, PCA, Ridge/Lasso, Neural Nets! Tree models (DecisionTree/RF) do NOT require feature scaling.',
    cueZh: '<b>对比</b>：距离/梯度类模型（KNN、KMeans、DBSCAN、SVM、PCA、Ridge、神经网络）<b>必须先标准化</b>；决策树与随机森林<b>不需要</b>标准化。'
  },

  /* -------------------- 2. FEATURE ENGINEERING & PCA -------------------- */
  {
    id: 'AT-06',
    cat: 'feat',
    week: 'W04',
    titleEn: 'Gini Impurity & Weighted Split Gini (CART)',
    titleZh: 'Gini 不纯度与节点分裂加权计算',
    formula: '$$\\text{Gini}(t) = 1 - \\sum_{j=1}^{c} [p(j|t)]^2, \\quad \\text{Gini}_{\\text{split}} = \\sum_{i=1}^{k} \\frac{n_i}{n}\\,\\text{Gini}(t_i)$$',
    code: `def gini(counts):
    p = np.array(counts) / np.sum(counts)
    return 1.0 - np.sum(p ** 2)`,
    inputEx: 'Parent (50,100) -> Child1 (50,10) [n1=60], Child2 (0,90) [n2=90]',
    outputEx: 'Gini(C1)=1-(5/6)²-(1/6)²=0.278, Gini(C2)=0 -> Split=(60/150)*0.278+0=0.111',
    cueEn: 'Range for 2 classes: [0, 0.5] (0 = pure single class; 0.5 = 50/50 max impurity). Choose split that MINIMIZES Gini_split!',
    cueZh: '<b>计算</b>：二分类纯节点 Gini=0，对半分最大 Gini=0.5；分裂后取各子节点按样本占比 $n_i/n$ 的加权平均，<b>越小越纯越优</b>。'
  },
  {
    id: 'AT-07',
    cat: 'feat',
    week: 'W04',
    titleEn: 'Entropy & Information Gain (ID3 / C4.5)',
    titleZh: '信息熵与信息增益 Information Gain',
    formula: '$$H(t) = -\\sum_{j=1}^{c} p(j|t)\\log_2 p(j|t), \\quad \\text{Gain} = H(\\text{parent}) - \\sum_{i=1}^{k}\\frac{n_i}{n}H(t_i)$$',
    code: `# Convention: 0 * log2(0) = 0
# Binary max entropy = 1.0 (at 0.5 / 0.5); pure node = 0.0`,
    inputEx: 'Node: C1=2, C2=4 (n=6) -> p1=1/3, p2=2/3',
    outputEx: 'H = -(1/3)*log2(1/3) - (2/3)*log2(2/3) = 0.918 bits',
    cueEn: 'Choose split that MAXIMIZES Information Gain (most reduction in entropy). Used in ID3 / C4.5.',
    cueZh: '<b>规则</b>：Gini 选分裂后<b>最小</b>（CART），Information Gain 选分裂后增益<b>最大</b>（ID3/C4.5）。记住 $0\\log_2 0 = 0$，二分类对半分 $H=1$。'
  },
  {
    id: 'AT-08',
    cat: 'feat',
    week: 'W04',
    titleEn: 'Filter vs Wrapper Feature Selection',
    titleZh: 'Filter 过滤式 vs Wrapper 包裹式特征选择',
    formula: '$$\\text{Filter: Data stats } (\\chi^2, F\\text{-test}) \\quad\\text{vs.}\\quad \\text{Wrapper: Greedy CV with Estimator (SFS, RFE)}$$',
    code: `from sklearn.feature_selection import SelectKBest, f_classif, RFE, SequentialFeatureSelector
sel_filter = SelectKBest(score_func=f_classif, k=2).fit(X, y)  # Filter: fast, model-agnostic
sel_wrap = RFE(estimator=RandomForestRegressor(), n_features_to_select=5).fit(X, y) # Wrapper`,
    inputEx: 'X.columns[sel_filter.get_support()]',
    outputEx: "Index(['petal-L', 'petal-W'])",
    cueEn: '`chi2` requires non-negative features; `f_classif` = ANOVA F-test for classification; `f_regression` for continuous y. Wrapper (SFS/RFE) is more accurate for target model but computationally expensive.',
    cueZh: '<b>对比</b>：Filter 独立于学习器、速度快无模型偏置；Wrapper（如 `SequentialFeatureSelector` 贪心前向/后向 CV、`RFE` 递归剔除）依赖特定模型精度打分，准但算力贵。'
  },
  {
    id: 'AT-09',
    cat: 'feat',
    week: 'W04',
    titleEn: 'Feature Selection vs Feature Reduction (PCA)',
    titleZh: '特征选择 vs 特征降维 PCA 线性投影',
    formula: '$$D\' = D U_k, \\quad S u_i = \\lambda_i u_i, \\quad \\text{Cov}(z_i, z_j)=0 \\;(i\\neq j), \\quad \\text{EVR}_i = \\frac{\\lambda_i}{\\sum_m \\lambda_m}$$',
    code: `from sklearn.decomposition import PCA
pca = PCA(n_components=2)
Z = pca.fit_transform(X_scaled)  # Check: pca.explained_variance_ratio_`,
    inputEx: 'Original 13 correlated attributes (standardized)',
    outputEx: '2 orthogonal PCs (linear combinations of ALL original features)',
    cueEn: 'Selection keeps a discrete subset of original interpretable columns; PCA uses ALL original features to form orthogonal linear combinations ordered by captured variance.',
    cueZh: '<b>区分</b>：Feature Selection 只保留原始列的子集（可解释性强）；PCA 用<b>全部原始特征的线性组合</b>构造互不相关（协方差为0）的主成分，按解释方差从大到小排列。'
  },

  /* -------------------- 3. REGRESSION & REGULARIZATION -------------------- */
  {
    id: 'AT-10',
    cat: 'reg',
    week: 'W02',
    titleEn: 'Multiple Linear Regression & Gradient Descent',
    titleZh: '多元线性回归与梯度下降迭代公式',
    formula: '$$\\hat{y} = \\theta^T x = \\beta_0 + \\sum_{j=1}^p \\beta_j x_j, \\qquad \\theta^{(\\tau+1)} = \\theta^{(\\tau)} - \\eta \\nabla J(\\theta^{(\\tau)})$$',
    code: `from sklearn.linear_model import LinearRegression
reg = LinearRegression().fit(X_train, y_train)
y_pred = reg.predict(X_val)  # reg.coef_, reg.intercept_`,
    inputEx: 'Minimize y=(x+5)² from x0=-3, lr η=0.2 -> dy/dx = 2(x+5) = 4',
    outputEx: 'x1 = -3 - 0.2*(4) = -3.8 (moves opposite to gradient toward -5)',
    cueEn: 'Closed-form OLS matrix costs O(np² + p³); when p is huge, iterative Gradient Descent is preferred. Watch learning rate η (too big diverges, too small slow).',
    cueZh: '<b>要点</b>：梯度下降一步手算 $x_{\\text{new}} = x_{\\text{old}} - \\eta \\cdot f\'(x_{\\text{old}})$；哑变量系数的含义是<b>相对于基准类别（reference group）的平均差值</b>。'
  },
  {
    id: 'AT-11',
    cat: 'reg',
    week: 'W02',
    titleEn: 'Ridge (L2) vs Lasso (L1) Regularization',
    titleZh: 'Ridge (L2) 与 Lasso (L1) 正则化防过拟合',
    formula: '$$J_{\\text{Ridge}} = \\text{MSE} + \\alpha \\sum_{j=1}^p \\beta_j^2 \\;(\\text{shrinks}), \\qquad J_{\\text{Lasso}} = \\text{MSE} + \\alpha \\sum_{j=1}^p |\\beta_j| \\;(\\text{sparse }0)$$',
    code: `from sklearn.linear_model import Ridge, Lasso
ridge = Ridge(alpha=0.1).fit(X_train, y_train)
lasso = Lasso(alpha=0.01).fit(X_train, y_train)`,
    inputEx: 'High-degree polynomial overfitting noisy sin(x)',
    outputEx: 'Larger alpha -> stronger penalty -> smoother curve (lower variance, higher bias)',
    cueEn: 'α=0 reduces to ordinary OLS (risk of overfitting); α→∞ shrinks all slopes→0 (underfitting). Lasso forces some coefficients to exact 0 (built-in feature selection).',
    cueZh: '<b>对比</b>：两者都惩罚大系数防过拟合；<b>Lasso (L1)</b> 会把冗余特征系数直接压成 <b>0</b>（自带特征稀疏选择），<b>Ridge (L2)</b> 只把系数缩小趋近 0 但不等于 0。$\\alpha$ 必须用验证集选！'
  },

  /* -------------------- 4. CLUSTERING & ASSOCIATION RULES -------------------- */
  {
    id: 'AT-12',
    cat: 'cluster',
    week: 'W03',
    titleEn: 'Association Rules: Support, Confidence & Lift',
    titleZh: '关联规则：支持度、置信度、提升度',
    formula: '$$s(X\\!\\to\\!Y)=\\frac{\\sigma(X\\cup Y)}{N}, \\quad c(X\\!\\to\\!Y)=\\frac{\\sigma(X\\cup Y)}{\\sigma(X)}, \\quad \\text{Lift}=\\frac{c(X\\!\\to\\!Y)}{s(Y)}=\\frac{P(X,Y)}{P(X)P(Y)}$$',
    code: `# Valid rule requires BOTH: Support >= minsup AND Confidence >= minconf
# Lift > 1: positive association | Lift = 1: independent | Lift < 1: negative`,
    inputEx: 'N=100: Tea=20, Coffee=90, Both=15 -> Rule: Tea -> Coffee',
    outputEx: 'Conf = 15/20 = 75% (looks high!), BUT Lift = 0.75 / 0.90 = 0.833 < 1 (misleading!)',
    cueEn: 'Confidence caveat (L3 P46): High confidence can be deceptive when consequent Y is already very popular! Always check Lift > 1.',
    cueZh: '<b>注</b>：即使置信度高达 75%，若平时喝咖啡的人本来就占 90%，$\\text{Lift}=0.75/0.90=0.83<1$，说明买茶反而<b>降低</b>买咖啡概率！'
  },
  {
    id: 'AT-13',
    cat: 'cluster',
    week: 'W05',
    titleEn: 'K-Means, K-Means++ & Bisecting K-Means',
    titleZh: 'K-Means、K-Means++ 与二分 Bisecting K-Means',
    formula: '$$\\text{SSE (Cohesion)} = \\sum_{i=1}^{K} \\sum_{x \\in C_i} \\|x - m_i\\|^2, \\quad m_i = \\frac{1}{|C_i|}\\sum_{x\\in C_i} x$$',
    code: `from sklearn.cluster import KMeans, BisectingKMeans
km = KMeans(n_clusters=3, random_state=42).fit(X_scaled)
bkm = BisectingKMeans(n_clusters=3, random_state=42).fit(X_scaled)  # labels_`,
    inputEx: 'Non-globular / differing sizes / differing densities',
    outputEx: 'Standard K-Means fails! Bisecting K-Means splits 1 cluster top-down into 2 repeatedly until K',
    cueEn: 'K-Means limitations: sensitive to initial centroids (mitigated by K-Means++), outliers, differing cluster sizes/densities, and non-globular shapes.',
    cueZh: '<b>机制</b>：Bisecting K-Means 采用<b>自顶向下层次二分</b>（从1个簇开始，每次挑一个簇用 K=2 切分，重复直到 K 个簇），比普通 K-Means 更不易受随机初始质心影响。'
  },
  {
    id: 'AT-14',
    cat: 'cluster',
    week: 'W05',
    titleEn: 'Hierarchical Clustering & 4 Linkage Rules',
    titleZh: '层次聚类距离矩阵更新与四种 Linkage 适用形状',
    formula: '$$d_{\\text{Single}}(A,B)=\\min_{x\\in A,y\\in B}d(x,y), \\quad d_{\\text{Complete}}=\\max d(x,y), \\quad d_{\\text{Avg}}=\\text{mean }d(x,y)$$',
    code: `from scipy.cluster import hierarchy
Z = hierarchy.linkage(X_scaled, method='ward')  # 'single' | 'complete' | 'average' | 'ward'
dn = hierarchy.dendrogram(Z)`,
    inputEx: 'Data shapes: Moons (curved) | Blobs (spherical) | Anisotropic / Varied',
    outputEx: 'Moons -> Single link | Compact spherical Blobs -> Ward | General -> Average/Complete',
    cueEn: 'No need to pre-specify K (cut dendrogram at desired height). Single link captures non-convex/curved shapes (Moons) but suffers from chaining noise; Complete/Ward prefer globular clusters.',
    cueZh: '<b>选型</b>：弯月非凸连通形状（Moons）选 <b>Single (MIN)</b>；紧凑球状簇（Blobs）选 <b>Ward</b>（最小方差合并）；抗噪折中选 <b>Average / Complete (MAX)</b>。'
  },
  {
    id: 'AT-15',
    cat: 'cluster',
    week: 'W05',
    titleEn: 'DBSCAN: Core, Border & Noise (-1)',
    titleZh: 'DBSCAN 密度聚类与噪声点判定',
    formula: '$$|\\mathcal{N}_{\\varepsilon}(x)| \\ge \\text{MinPts} \\implies \\text{Core}; \\quad \\text{in }\\mathcal{N}_{\\varepsilon}(\\text{Core})\\implies \\text{Border}; \\quad \\text{else Noise }(-1)$$',
    code: `from sklearn.cluster import DBSCAN
db = DBSCAN(eps=0.5, min_samples=5).fit(X_scaled)
n_noise = (db.labels_ == -1).sum()`,
    inputEx: 'Arbitrary shapes + background outliers',
    outputEx: 'db.labels_ == -1 marks noise points; discovers cluster count automatically',
    cueEn: 'Strengths: handles arbitrary non-globular shapes & filters noise (`label == -1`) without setting K. Weakness: struggles with clusters of widely varying densities and high-dimensional space.',
    cueZh: '<b>代码</b>：统计噪声点数量直接写 `(db.labels_ == -1).sum()`！`eps` 太大所有点并成一簇，`eps` 太小大量点变 `-1` 噪声。'
  },

  /* -------------------- 5. CLASSIFICATION & ENSEMBLES -------------------- */
  {
    id: 'AT-16',
    cat: 'clf',
    week: 'W07',
    titleEn: 'Decision Tree Classifier & Layer Control',
    titleZh: '决策树分类器导入、最大层数与后剪枝',
    formula: '$$\\text{max\\_depth} = L \\implies \\text{at most } 2^L \\text{ leaf nodes}; \\quad R_\\alpha(T) = R(T) + \\alpha |\\widetilde{T}|$$',
    code: `from sklearn.tree import DecisionTreeClassifier, plot_tree
clf = DecisionTreeClassifier(max_depth=8, random_state=42)
clf.fit(X_train, y_train)`,
    inputEx: 'Sample Final Problem 3(4): Decision tree of maximum 8 layers',
    outputEx: 'Library: scikit-learn (`sklearn.tree`) | `DecisionTreeClassifier(max_depth=8)`',
    cueEn: 'Axis-parallel boundaries; greedy Hunt/CART induction. Pre-pruning: `max_depth`, `min_samples_split`, `min_samples_leaf`. Post-pruning in sklearn: `ccp_alpha` (`cost_complexity_pruning_path`).',
    cueZh: '<b>示例</b>：库名写 `scikit-learn` (`from sklearn.tree import DecisionTreeClassifier`)，最大 8 层写 `model = DecisionTreeClassifier(max_depth=8)`！'
  },
  {
    id: 'AT-17',
    cat: 'clf',
    week: 'W07',
    titleEn: 'Bagging vs Random Forest vs Boosting vs Stacking',
    titleZh: '四大集成学习机制对比与 AdaBoost 权重公式',
    formula: '$$\\alpha_t = \\frac{1}{2}\\ln\\!\\left(\\frac{1-\\varepsilon_t}{\\varepsilon_t}\\right), \\qquad w_i^{(t+1)} = \\frac{w_i^{(t)}}{Z_t}\\exp\\!\\left(\\pm \\alpha_t\\right)$$',
    code: `from sklearn.ensemble import RandomForestClassifier, BaggingClassifier, AdaBoostClassifier, StackingClassifier
rf = RandomForestClassifier(n_estimators=100, random_state=42).fit(X_train, y_train)
ada = AdaBoostClassifier(n_estimators=50, random_state=42).fit(X_train, y_train)`,
    inputEx: 'AdaBoost base error ε_t > 0.5 -> discarded / weights reset to 1/n',
    outputEx: 'Misclassified records get weight * exp(+α_t) (increased); correct get * exp(-α_t)',
    cueEn: 'Bagging: parallel bootstrap (with replacement) -> reduces variance. RF: Bagging + random feature subset per split (decorrelates trees). Boosting: sequential weight update focusing on hard errors -> reduces bias. Stacking: Level-1 heterogeneous models + Level-2 meta-learner (e.g., LogisticRegression).',
    cueZh: '<b>区分</b>：① <b>Bagging</b> 并行有放回抽样投票降方差；② <b>Random Forest</b> = Bagging + 节点随机抽特征子集；③ <b>AdaBoost</b> 串行调高错分样本权重（若 $\\varepsilon_t>0.5$ 丢弃重置）；④ <b>Stacking</b> 异质基模型输出喂给二层 Meta-model（如逻辑回归 $\\sigma(\\text{logit})$）。'
  },
  {
    id: 'AT-18',
    cat: 'clf',
    week: 'W07',
    titleEn: 'Support Vector Machine (Max Margin & Kernel Trick)',
    titleZh: '支持向量机最大间隔与核技巧',
    formula: '$$\\text{Margin} = \\frac{2}{\\|w\\|}, \\qquad K(x_i, x_j) = \\phi(x_i)\\cdot\\phi(x_j)$$',
    code: `from sklearn.svm import SVC
svm = SVC(C=1.0, kernel='rbf', gamma='scale').fit(X_train_scaled, y_train)`,
    inputEx: 'Two separating hyperplanes B1 (wide margin) vs B2 (narrow margin)',
    outputEx: 'B1 is better: maximizes margin 2/||w|| -> better generalization; depends ONLY on Support Vectors',
    cueEn: 'Soft-margin C trades off margin width vs slack violations (large C = narrow margin, risk overfitting). Nonlinear boundaries solved via Kernel Trick (RBF, Poly) without explicit high-dim coordinates.',
    cueZh: '<b>性质</b>：SVM 决策边界<b>仅由边界上的支持向量决定</b>，最大间隔泛化最好；线性不可分时引入松弛变量（惩罚系数 `C`）与 <b>Kernel Trick</b> 隐式映射高维空间。'
  },
  {
    id: 'AT-19',
    cat: 'clf',
    week: 'W07',
    titleEn: 'Class Imbalance, Confusion Matrix & Cost-Sensitive Rule',
    titleZh: '类别不平衡、混淆矩阵与期望代价最小决策',
    formula: '$$\\text{Precision}=\\frac{TP}{TP+FP},\\; \\text{Recall (TPR)}=\\frac{TP}{TP+FN},\\; F_1=\\frac{2PR}{P+R}=\\frac{2TP}{2TP+FP+FN}$$',
    code: `from sklearn.metrics import classification_report, ConfusionMatrixDisplay
clf_bal = RandomForestClassifier(class_weight='balanced').fit(X_train, y_train)
print(classification_report(y_test, clf_bal.predict(X_test)))`,
    inputEx: '1 fraud in 1000 txns -> "always Non-Fraud" gets 99.9% Accuracy but Recall=0!',
    outputEx: 'Total Cost = Σ f(i,j)*C(i,j) | Classify x as + iff Cost(+) < Cost(-)',
    cueEn: 'Bank manager cares most about FN (missed fraud, high C(+,-)) -> Recall! Remedies: (1) Precision/Recall/F1/ROC-AUC; (2) Cost-sensitive `class_weight="balanced"`; (3) Under-sampling / Over-sampling (SMOTE).',
    cueZh: '<b>计算</b>：99.9% 准确率在欺诈检测中毫无意义（全猜正常就行），漏报 `FN` 代价极高故最看重 <b>Recall</b>。给定代价矩阵 $C(i,j)$，总代价 $=\\sum f(i,j)C(i,j)$；单样本期望代价 $\\text{Cost}(+)=p(+)C(+,+)+p(-)C(-,+)$，选期望代价更小的类！'
  },

  /* -------------------- 6. TIME SERIES & ARIMA -------------------- */
  {
    id: 'AT-20',
    cat: 'ts',
    week: 'W08',
    titleEn: 'SMA, SES & ETS Taxonomy (Holt / Holt-Winters)',
    titleZh: '移动平均、指数平滑手算与 ETS 模型族',
    formula: '$$F_{t+1}^{\\text{SMA}} = \\frac{1}{m}\\sum_{k=0}^{m-1} Y_{t-k}, \\qquad F_{t+1}^{\\text{SES}} = L_t = \\alpha Y_t + (1-\\alpha)L_{t-1} = L_{t-1} + \\alpha(Y_t - L_{t-1})$$',
    code: `from statsmodels.tsa.exponential_smoothing.ets import ETSModel
# SES: trend=None, seasonal=None | Holt: trend='add' | Holt-Winters: trend='add', seasonal='add'
fit = ETSModel(train['y'], error='add', trend='add', seasonal='add', seasonal_periods=12).fit()
pred = fit.forecast(12)`,
    inputEx: 'L1 = Y1 = 100; Y2 = 120, α = 0.2',
    outputEx: 'F3 = L2 = 0.2*(120) + 0.8*(100) = 104.0 (Large α reacts faster to recent jumps)',
    cueEn: 'SES = ETS(A,N,N) (level only, no trend/seasonality); Double Moving Average & Holt-Linear = ETS(A,A,N) (level + trend); Holt-Winters = ETS(A,A,A) (level + trend + seasonality).',
    cueZh: '<b>要点</b>：SES 初始 $L_1=Y_1$，每步等于“上次预测 + $\\alpha\\times$上次误差”；无趋势无季节用 SES，有趋势无季节用 Holt-Linear / 双重移动平均，趋势+季节齐全用 <b>Holt-Winters</b>。'
  },
  {
    id: 'AT-21',
    cat: 'ts',
    week: 'W09',
    titleEn: 'Stationarity Pipeline: Box-Cox -> Deseasonalize -> Difference',
    titleZh: '平稳化三步流水线与 KPSS 检验',
    formula: '$$\\text{1) Box-Cox (stabilize variance)} \\to \\text{2) Deseasonalize } (\\text{lag }m) \\to \\text{3) Difference } \\Delta y_t = y_t - y_{t-1} \\text{ (de-trend)}$$',
    code: `from scipy.stats import boxcox
from statsmodels.tsa.stattools import kpss
y_bc, lam = boxcox(df['demand'])
stat, p_val, lags, crit = kpss(df['Close'].diff().dropna())  # H0: Stationary (p < 0.05 => reject => non-stationary)`,
    inputEx: 'Sample Final Q5(1): Close_t vs First-differenced D_Close_t = Close_t - Close_{t-1}',
    outputEx: 'Choose (b) D_Close_t! Raw BTC Close_t has strong trend/random walk (non-stationary); AR requires stationarity (constant mean & variance).',
    cueEn: 'CRITICAL KPSS Note: In KPSS test, Null Hypothesis H0 = series IS stationary! (p < 0.05 rejects stationarity; opposite of ADF!). Exponential trend Y_t = c*e^(bt)*u_t linearized via ln(Y_t)=a+bt (b ≈ % growth/period).',
    cueZh: '<b>示例</b>：自回归模型要求序列<b>平稳（均值、方差、自协方差不随时间变化）</b>！原始比特币价格含剧烈趋势（非平稳随机游走），一阶差分 $D\\_\\text{Close}_t = \\text{Close}_t - \\text{Close}_{t-1}$ 消除趋势变平稳，故必选 <b>(b)</b>！注意 <b>KPSS 原假设 $H_0$ 是平稳</b>（$p>0.05$ 才平稳）。'
  },
  {
    id: 'AT-22',
    cat: 'ts',
    week: 'W09',
    titleEn: 'ARIMA(p, d, q), PACF/ACF Order Rules & SARIMA',
    titleZh: 'ARIMA / SARIMA 阶数判定（PACF 定 p，ACF 定 q）与预测代码',
    formula: '$$y\'_t = c + \\sum_{i=1}^p \\varphi_i y\'_{t-i} + \\sum_{j=1}^q \\theta_j \\varepsilon_{t-j} + \\varepsilon_t \\quad (y\'_t = \\Delta^d y_t)$$',
    code: `from statsmodels.tsa.arima.model import ARIMA
from statsmodels.graphics.tsaplots import plot_acf, plot_pacf
model_fit = ARIMA(df['Close'], order=(2, 1, 0)).fit()  # AR(2) on 1st-differenced Close
fc = model_fit.forecast(5).round(2)`,
    inputEx: 'Sample Final Q5(2): 5-day ahead forecast on Close; or Seasonal monthly m=12',
    outputEx: 'PACF cutoff -> AR order p | ACF cutoff -> MA order q | SARIMA: seasonal_order=(P,D,Q,12)',
    cueEn: 'AR(1): φ=0 white noise; φ=1,c=0 random walk; φ=1,c≠0 random walk with drift. Notice ARIMA MA(q) regresses on past forecast ERRORS ε_{t-j}, NOT moving average of raw Y!',
    cueZh: '<b>定阶与代码</b>：<b>PACF 截尾定 AR($p$)，ACF 截尾定 MA($q$)</b>，差分次数定 $d$（季度 $m=4$，月度 $m=12$）。若对原序列直接建带一阶差分的自回归：`ARIMA(df["Close"], order=(p, 1, 0)).fit().forecast(5)`（自动还原回价格尺度！若先手动 `.diff()` 再喂 `order=(p,0,0)`，记得用最后一天价格累加 `cumsum()` 还原！）。'
  },

  /* -------------------- 7. DEEP LEARNING (ANN / RNN / CNN) -------------------- */
  {
    id: 'AT-23',
    cat: 'dl',
    week: 'W10',
    titleEn: 'Perceptron, MLP, XOR & Activation Functions',
    titleZh: '感知机局限（XOR）、多层网络与四大激活函数',
    formula: '$$\\sigma(z)=\\frac{1}{1+e^{-z}}\\in(0,1),\\; \\tanh(z)\\in(-1,1),\\; \\text{ReLU}(z)=\\max(0,z),\\; \\text{Softmax}(z_k)=\\frac{e^{z_k}}{\\sum_j e^{z_j}}$$',
    code: `import tensorflow as tf
model = tf.keras.Sequential([
    tf.keras.layers.Dense(64, activation='relu', input_shape=(784,)),
    tf.keras.layers.Dense(10, activation='softmax')  # 10-class probability output
])`,
    inputEx: '28x28 grayscale image -> 784 input nodes; 10 digit classes (0..9)',
    outputEx: 'Output vector y=(p0..p9), Σp_i=1, predicted class = argmax_j p_j',
    cueEn: 'Single-layer Perceptron is a linear classifier (can solve AND/OR, CANNOT solve nonlinear XOR -> requires hidden layer!). ReLU avoids vanishing gradient in deep hidden layers; Softmax for multi-class output layer.',
    cueZh: '<b>要点</b>：单层感知机只能画直线（解不了 <b>XOR 异或</b>），必须加隐藏层与非线性激活函数；隐藏层首选 <b>ReLU</b>，二分类输出用 <b>Sigmoid</b>，多分类概率输出用 <b>Softmax</b>。'
  },
  {
    id: 'AT-24',
    cat: 'dl',
    week: 'W10',
    titleEn: 'RNN / LSTM Sequence Windowing & CNN Image Pipeline',
    titleZh: 'RNN/LSTM 时序滑窗与 CNN 卷积视觉架构',
    formula: '$$\\text{CNN: Conv} \\to \\text{ReLU} \\to \\text{MaxPool} \\to \\text{Flatten} \\to \\text{Dense (FC)}$$',
    code: `# Normalize ONLY with training stats before LSTM!
train_mean, train_std = data[:TRAIN_SPLIT].mean(), data[:TRAIN_SPLIT].std()
data_norm = (data - train_mean) / train_std
# LSTM model: tf.keras.layers.LSTM(32, input_shape=x_train.shape[-2:])`,
    inputEx: 'Hourly weather data: 5 days history -> history_size = 5*24 = 120; predict +6h',
    outputEx: 'LSTM gates (0..1 sigmoid) solve Vanilla RNN vanishing gradient / forgetting long-term dependencies',
    cueEn: 'Why CNN over PCA/SVM on images (L10 P121/P137)? PCA/SVM rely on handcrafted features & flatten pixels (destroying 2D spatial structure/local edges). CNN learns local spatial hierarchy automatically. Layers WITH trainable parameters: CONV & Fully Connected (MaxPool/ReLU/Flatten have 0 trainable weights!).',
    cueZh: '<b>要点</b>：① 普通 RNN 有梯度消失、遗忘远期信息问题，<b>LSTM</b> 用门控机制保留长短期记忆；② 图像不用传统 PCA/SVM 因为它们丢失 <b>2D 局部空间结构</b>且靠手工特征；CNN 中<b>只有 Conv 层和全连接层有可训练参数</b>（Pooling/ReLU 无参数）！'
  },

  /* -------------------- 8. MODEL ASSESSMENT, PRUNING & DESIGN -------------------- */
  {
    id: 'AT-25',
    cat: 'eval',
    week: 'W11',
    titleEn: 'Regression Accuracy Metrics (MAE, Avg Error, MAPE, RMSE)',
    titleZh: '连续预测评估指标全集（含符号误差辨析）',
    formula: '$$\\text{MAE}=\\frac{1}{n}\\sum |e_i|,\\quad \\text{AvgErr}=\\frac{1}{n}\\sum e_i,\\quad \\text{MAPE}=\\frac{100\\%}{n}\\sum\\left|\\frac{e_i}{y_i}\\right|,\\quad \\text{RMSE}=\\sqrt{\\frac{1}{n}\\sum e_i^2}$$',
    code: `from sklearn.metrics import mean_absolute_error, root_mean_squared_error, r2_score
mae = mean_absolute_error(y_true, y_pred)
rmse = root_mean_squared_error(y_true, y_pred)`,
    inputEx: 'Errors e = y - y_hat = [+10, -10]',
    outputEx: 'AvgErr = 0 (cancels out! Indicates over/under-prediction bias) | MAE = 10 | RMSE = 10',
    cueEn: 'RMSE penalizes large errors more heavily than MAE and shares the same unit as Y. Average Error retains signs to diagnose systematic over- or under-prediction.',
    cueZh: '<b>区分</b>：`Average Error` 保留正负号会相互抵消，专门用来看模型整体是<b>系统性高估还是低估</b>；`RMSE` 与目标变量同量纲且对大误差惩罚更重；`MAPE` 给百分比偏差（$y_i=0$ 时不可用）。'
  },
  {
    id: 'AT-26',
    cat: 'eval',
    week: 'W11',
    titleEn: 'Decision Tree Pessimistic Error & Post-Pruning',
    titleZh: '决策树悲观误差公式与剪枝偏差-方差权衡',
    formula: '$$e_{\\text{gen}}(T) = \\text{err}(T) + W \\cdot \\frac{k}{N_{\\text{train}}} = \\frac{E_{\\text{train}} + W \\cdot k}{N_{\\text{train}}}$$',
    code: `# E_train = misclassified count on training set; k = number of leaf nodes
# W = penalty per leaf (e.g., W=1 in Sample Final P3, or W=0.5 in L11 P64)
# Post-pruning rule: If e_gen(After split) > e_gen(Before split) => PRUNE!`,
    inputEx: 'Sample Final P3: N_train=15, Full tree E_train=0, k=6 leaves, penalty W=1',
    outputEx: 'Training error = 0/15 = 0.00 | Pessimistic error = (0 + 1*6)/15 = 6/15 = 0.40',
    cueEn: 'Behavior vs Complexity (Sample Final P3(3)): As tree complexity (depth/leaves) increases, training error monotonically decreases (to 0), while validation error first decreases (reducing underfitting) then increases (overfitting noise)! Optimal pruned tree sits at the minimum of validation error.',
    cueZh: '<b>要点</b>：总叶节点数 $k$ 一定要数准！惩罚 $W=1$ 时，$e_{\\text{gen}}=(E_{\\text{train}}+1\\times k)/N_{\\text{train}}$。复杂度评述满分模板：随复杂度（叶节点数）增加，<b>训练误差单调下降</b>，而<b>验证误差呈 U 型（先降后升）</b>——过深时记住训练噪声导致过拟合，适度剪枝能显著降低验证误差。'
  },
  {
    id: 'AT-27',
    cat: 'eval',
    week: 'W11',
    titleEn: 'Hold-out, K-Fold CV, Nested CV & GridSearchCV',
    titleZh: '交叉验证、嵌套交叉验证与超参数网格搜索',
    formula: '$$\\bar{e}_{\\text{CV}} = \\frac{1}{K}\\sum_{i=1}^{K} e_i, \\qquad \\text{Nested CV: Inner loop tunes }\\lambda, \\text{ Outer loop evaluates generalization}$$',
    code: `from sklearn.model_selection import GridSearchCV, cross_val_score
grid = GridSearchCV(SVC(), param_grid={'C': [0.1, 1, 10], 'gamma': [0.01, 0.1]}, cv=5)
grid.fit(X_train, y_train)  # grid.best_params_, grid.best_score_`,
    inputEx: '9 records (RID 1..9) in 3-fold CV',
    outputEx: 'Fold1: Val(1,2,3) Train(4..9) | Fold2: Val(4,5,6) Train(1..3,7..9) | Fold3: Val(7,8,9) Train(1..6)',
    cueEn: 'NEVER tune hyperparameters on the final Test Set! Hold-out splits Train / Validation / Test; Nested-CV uses inner CV for hyperparameter selection and outer CV for unbiased model comparison.',
    cueZh: '<b>注</b>：随机 K-Fold CV <b>绝对不能直接用于时间序列</b>（会用未来数据预测过去造成时间穿越泄露）！超参数调优用验证集或内层 CV，测试集只能最后碰一次。'
  },
  {
    id: 'AT-28',
    cat: 'eval',
    week: 'W11',
    titleEn: 'Rolling-Forecasting Evaluation & A/B Testing Framework',
    titleZh: '时间序列滚动预测评估设计 & A/B 测试六步法',
    formula: '$$\\text{Step }j\\;(j=1\\dots M): \\text{Train on } [1,\\; T_0+j-1] \\longrightarrow \\text{Forecast } \\hat{y}_{T_0+j} \\longrightarrow e_j = y_{T_0+j}-\\hat{y}_{T_0+j}$$',
    code: `# Method Design Blueprint (Sample Final Q5(3) - 10 pts, NO coding needed):
# 1. Validation Split: chronological split at T0; hold out last M days [T0+1 .. T0+M] as rolling validation window.
# 2. Rolling Origin Loop: at day t, fit on [1..t] (expanding) or [t-W+1..t] (sliding), predict t+1 ONLY, then append actual y_{t+1} and roll forward.
# 3. Metrics & Comparison: compute RMSE = sqrt(mean(e_j^2)) and MAE = mean(|e_j|) across all M 1-step forecasts; pick model (e.g. ARIMA vs ETS vs AR(p)) with lowest validation RMSE/MAE.`,
    inputEx: 'A/B Testing 6 Steps (L11 P76-81)',
    outputEx: '1.KPI & Variant -> 2.Hypothesis -> 3.Key variables -> 4.Randomized exp (T-test/DID) -> 5.Significance (p-val) -> 6.Conclusion',
    cueEn: 'Sample Final Q5(3) (10 points!) specifically grades three pillars: (1) Chronological rolling validation dataset (no future leakage); (2) Metric formulas (RMSE/MAE over M next-day errors); (3) Fair multi-model comparison on identical rolling horizon.',
    cueZh: '<b>评估步骤</b>：无需写代码，必须按三段作答：① <b>验证集划分</b>：按时间顺序取末尾 $M$ 天作滚动验证期，第 $j$ 步仅用 $\\le T_0+j-1$ 的历史数据训练并预测下一天 $\\hat{y}_{T_0+j}$，观测真值后窗口向前推进一天；② <b>指标与公式</b>：写出 $e_j = y_{T_0+j}-\\hat{y}_{T_0+j}$ 及 $\\text{RMSE}=\\sqrt{\\frac{1}{M}\\sum_{j=1}^M e_j^2}$、$\\text{MAE}=\\frac{1}{M}\\sum |e_j|$；③ <b>模型对比</b>：在同一滚动窗口上对比候选模型（如不同阶数 AR/ARIMA/Holt-Winters），选滚动 RMSE 最小者。'
  }
];
