/* ==========================================================================
   04 · 题库 (32 EXAM-ALIGNED DRILLS: HAND-CALC, PYTHON CODE-FILL, CONCEPT MCQ)
   Covers every week W02–W11, in-class quizzes, assignments, and Sample Final.
   ========================================================================== */

window.DRILLS_DATA = [
  /* ==================== W02 REGRESSION & REGULARIZATION ==================== */
  {
    id: 'Q01', week: 'W02', type: 'calc',
    stemEn: 'Gradient Descent Hand-Calc (L2 Slide 37): Minimize $y = (x + 5)^2$ starting from initial $x_0 = -3$ with learning rate $\\eta = 0.2$. What is the updated value $x_1$ after ONE iteration?',
    stemZh: '梯度下降一步手算：最小化 $y=(x+5)^2$，初值 $x_0=-3$，学习率 $\\eta=0.2$，迭代一步后的 $x_1$ 等于多少？',
    answer: -3.8, tolerance: 0.02, unit: '',
    explainEn: 'Derivative $dy/dx = 2(x+5)$. At $x_0 = -3$, gradient $= 2(-3+5) = 4$. Update: $x_1 = x_0 - \\eta \\cdot 4 = -3 - 0.2(4) = -3.8$.',
    explainZh: '导数 $f\'(x)=2(x+5)$，在 $x_0=-3$ 处梯度为 $4$；更新公式 $x_1 = -3 - 0.2 \\times 4 = -3.8$。'
  },
  {
    id: 'Q02', week: 'W02', type: 'mcq',
    stemEn: 'In Airbnb multiple linear regression, categorical variable `cancellation_policy` has 3 levels (`flexible`, `moderate`, `strict`). If `flexible` is the reference category and the dummy coefficient on `strict` is $+0.18$ (target is `log_price`), what does $+0.18$ mean?',
    stemZh: '多元线性回归中，`cancellation_policy` 有 3 个水平，以 `flexible` 为基准类，`strict` 哑变量系数为 $+0.18$（因变量为 `log_price`），其准确含义是？',
    options: [
      'Holding all other predictors constant, listings with `strict` policy have an expected `log_price` 0.18 higher than `flexible` listings.',
      'Listings with `strict` policy have an expected `log_price` 0.18 higher than the average of all listings.',
      'We must include 3 dummy variables plus an intercept to avoid multicollinearity.',
      '`strict` causes an 18% drop in booking demand.'
    ],
    correct: 0,
    explainEn: 'With $k=3$ categories and an intercept, we use $k-1=2$ dummies. Each dummy coefficient is interpreted relative to the omitted baseline category (`flexible`), ceteris paribus.',
    explainZh: '$k$ 个类别配合截距项只能放 $k-1$ 个哑变量（否则完全共线）；每个哑变量系数均表示控制其他变量不变时<b>相对于被省略的基准组</b>的平均差值。'
  },
  {
    id: 'Q03', week: 'W02', type: 'mcq',
    stemEn: 'Comparing Ridge (L2) and Lasso (L1) regularization when fitting a high-degree polynomial regression:',
    stemZh: '关于高阶多项式回归中的 Ridge (L2) 与 Lasso (L1) 正则化，下列说法正确的是：',
    options: [
      'Lasso uses $\\alpha \\sum |\\beta_j|$ and can force irrelevant coefficients to exact 0, whereas Ridge uses $\\alpha \\sum \\beta_j^2$ and shrinks coefficients toward 0 without exact sparsity.',
      'Increasing penalty $\\alpha \\to \\infty$ reduces bias and increases variance.',
      'Optimal hyperparameter $\\alpha$ should be chosen by minimizing training MSE.',
      'Ridge forces most coefficients to exact zero while Lasso never zeroes out weights.'
    ],
    correct: 0,
    explainEn: 'Lasso (L1) induces sparse solutions (exact 0s -> feature selection). Ridge (L2) shrinks correlated weights smoothly. $\\alpha$ MUST be selected on a validation set / CV, never training MSE (which always picks $\\alpha=0$).',
    explainZh: 'Lasso (L1) 能将冗余系数直接压为 0；Ridge (L2) 仅平滑缩小系数。$\\alpha$ 若按训练集误差选永远会选 $\\alpha=0$，必须用验证集选择！'
  },
  {
    id: 'Q04', week: 'W02', type: 'code',
    stemEn: 'Complete the `scikit-learn` snippet to train a Ridge Regression model with penalty $\\alpha = 0.1$ and compute validation MAE:',
    stemZh: '补全代码：从 `sklearn` 导入并实例化惩罚系数为 `0.1` 的 Ridge 回归模型，计算验证集 MAE：',
    codeTemplate: `from sklearn.linear_model import {{0}}
from sklearn.metrics import {{1}}

model = Ridge({{2}}=0.1)
model.fit(X_train, y_train)
mae = mean_absolute_error(y_val, model.predict(X_val))`,
    blanks: [
      ['Ridge'],
      ['mean_absolute_error'],
      ['alpha']
    ],
    explainEn: '`from sklearn.linear_model import Ridge`, `from sklearn.metrics import mean_absolute_error`, parameter name is `alpha=0.1`.',
    explainZh: '类名 `Ridge`，评估函数 `mean_absolute_error`，正则化强度参数名为 `alpha`。'
  },

  /* ==================== W03 DATA EXPLORATION & ASSOCIATION ==================== */
  {
    id: 'Q05', week: 'W03', type: 'mcq',
    stemEn: 'According to Lecture 3 attribute taxonomy, what are the exact attribute types of `(zip_code, cancellation_policy, temperature_Celsius, transaction_amount_HKD)` respectively?',
    stemZh: '按第三周属性分类体系，`邮政编码、取消政策(flex<mod<strict)、摄氏温度、交易金额(HKD)` 依次属于什么类型？',
    options: [
      'Nominal, Ordinal, Interval, Ratio',
      'Ratio, Nominal, Interval, Ratio',
      'Nominal, Nominal, Ratio, Ratio',
      'Ordinal, Ordinal, Interval, Interval'
    ],
    correct: 0,
    explainEn: 'Zip code only distinguishes regions (Nominal); policy has order (Ordinal); °C has meaningful differences but arbitrary zero (Interval); HKD amount has true zero and meaningful ratios (Ratio).',
    explainZh: '邮编数字仅区分地区（Nominal）；取消政策有松紧顺序（Ordinal）；摄氏度无绝对零点不可算倍数（Interval）；交易金额有绝对零点可算倍数（Ratio）。'
  },
  {
    id: 'Q06', week: 'W03', type: 'calc',
    stemEn: 'Association Rule Lift Hand-Calc (L3 Slide 46): Among 100 transactions, 20 contain Tea, 90 contain Coffee, and 15 contain BOTH Tea and Coffee. Compute the **Lift** of rule $\\{\\text{Tea}\\} \\to \\{\\text{Coffee}\\}$ (round to 3 decimals).',
    stemZh: '关联规则手算：100 笔交易中，买茶 20 笔，买咖啡 90 笔，同时买茶和咖啡 15 笔。求规则 $\\{\\text{Tea}\\}\\to\\{\\text{Coffee}\\}$ 的 **Lift**（保留两位或三位小数均可）。',
    answer: 0.833, tolerance: 0.015, unit: '',
    explainEn: 'Confidence $c(\\text{Tea}\\to\\text{Coffee}) = 15/20 = 0.75$. Support $s(\\text{Coffee}) = 90/100 = 0.90$. $\\text{Lift} = 0.75 / 0.90 = 0.833 < 1$ (negative association despite 75% confidence!).',
    explainZh: '$\\text{Confidence}=15/20=0.75$，$s(\\text{Coffee})=90/100=0.90$，$\\text{Lift}=0.75/0.90=0.833 < 1$。这正是课件警示的“高置信度假象”！'
  },
  {
    id: 'Q07', week: 'W03', type: 'code',
    stemEn: 'Sample Final Q1 Pattern: Count missing values in column `"Churn"` and compute the Interquartile Range (IQR) of `"LastTransaction"`:',
    stemZh: '补全 Sample Final Q1 核心代码：统计 `"Churn"` 列缺失行数，并计算 `"LastTransaction"` 列的四分位距 IQR：',
    codeTemplate: `n_missing = df['Churn'].{{0}}().sum()
q1 = df['LastTransaction'].{{1}}(0.25)
q3 = df['LastTransaction'].quantile({{2}})
iqr = round(q3 - q1, 2)`,
    blanks: [
      ['isna', 'isnull'],
      ['quantile'],
      ['0.75', '.75']
    ],
    explainEn: 'Use `.isna().sum()` (or `.isnull().sum()`) for missing row count, and `.quantile(0.75) - .quantile(0.25)` for IQR.',
    explainZh: '缺失统计用 `.isna().sum()` 或 `.isnull().sum()`；四分位数用 `.quantile(0.25)` 与 `.quantile(0.75)`。'
  },
  {
    id: 'Q08', week: 'W03', type: 'mcq',
    stemEn: 'For a heavily right-skewed variable with extreme upper outliers (such as raw housing price or customer transaction amount), which pair of outlier detector and feature scaler is most robust?',
    stemZh: '面对严重右偏且含极端高值离群点的交易金额变量，最稳健的异常检测与缩放组合是？',
    options: [
      'IQR fence ($[Q_1 - 1.5\\text{IQR}, Q_3 + 1.5\\text{IQR}]$) + `RobustScaler` (median & IQR)',
      'Z-score ($|z|>3$) + `StandardScaler` (mean & std)',
      'Mean imputation + `MaxAbsScaler`',
      'Replacing all values above the mean with 0'
    ],
    correct: 0,
    explainEn: 'Mean and standard deviation are heavily distorted by extreme outliers, masking outliers in Z-scores. Median and IQR (`RobustScaler`) resist extreme tail distortion.',
    explainZh: '均值与标准差极易被极端高值拉偏，中位数与 IQR 组成的箱线图边界 + `RobustScaler` 对离群值最稳健。'
  },

  /* ==================== W04 FEATURE ENGINEERING & PCA ==================== */
  {
    id: 'Q09', week: 'W04', type: 'calc',
    stemEn: 'W04 In-Class Quiz (Slide 44): A parent node of 150 Iris records is split by sepal length into Set 1 (`Setosa`: 50, `Non-Setosa`: 10) and Set 2 (`Setosa`: 0, `Non-Setosa`: 90). Compute the weighted **Gini_split** after splitting.',
    stemZh: 'W04 随堂测验原题：150 条样本分裂为 Set 1（Setosa=50, Non-Setosa=10）和 Set 2（Setosa=0, Non-Setosa=90），求分裂后的加权 **Gini_split**。',
    answer: 0.111, tolerance: 0.005, unit: '',
    explainEn: '$\\text{Gini}(\\text{Set 1}) = 1 - (50/60)^2 - (10/60)^2 = 1 - 25/36 - 1/36 = 10/36 \\approx 0.2778$. $\\text{Gini}(\\text{Set 2}) = 1 - 0^2 - 1^2 = 0$. Weighted $\\text{Gini}_{\\text{split}} = (60/150)\\times(10/36) + (90/150)\\times 0 = 1/9 \\approx 0.1111$.',
    explainZh: '$\\text{Gini}_1 = 1-(5/6)^2-(1/6)^2 = 10/36 \\approx 0.2778$，$\\text{Gini}_2 = 0$；按样本占比加权：$(60/150)\\times(10/36) = 1/9 \\approx 0.111$。'
  },
  {
    id: 'Q10', week: 'W04', type: 'mcq',
    stemEn: 'What is the fundamental difference between **Feature Selection** (e.g., `SelectKBest`, `RFE`) and **Feature Reduction** (e.g., `PCA`)?',
    stemZh: '特征选择（Feature Selection）与特征降维（Feature Reduction，如 PCA）的本质区别是？',
    options: [
      'Feature Selection retains a discrete subset of original features, whereas PCA combines ALL original features linearly into new orthogonal components.',
      'PCA is a supervised Wrapper model that requires class labels $y$, whereas `RFE` is unsupervised.',
      'Feature Selection creates uncorrelated orthogonal axes ordered by eigenvalues.',
      'PCA drops low-variance original columns without transforming the kept columns.'
    ],
    correct: 0,
    explainEn: 'Slide 49 & 65: Feature Selection picks a subset of original columns; PCA is an unsupervised linear projection using ALL original attributes to produce orthogonal (0-covariance) components ordered by variance explained.',
    explainZh: '特征选择保留原始列的离散子集（物理含义不变）；PCA 是无监督线性变换，用<b>全部原始特征的线性组合</b>生成互不正交（协方差为0）的新主成分。'
  },
  {
    id: 'Q11', week: 'W04', type: 'code',
    stemEn: 'W04 Assignment Q1: Use ANOVA F-test (`f_classif`) in `SelectKBest` (a Filter model) to select the top 2 features on `(X, y)`:',
    stemZh: 'W04 作业第 1 题：使用 Filter 模型 `SelectKBest` 搭配方差分析 `f_classif` 选出前 2 个最优特征：',
    codeTemplate: `from sklearn.feature_selection import {{0}}, {{1}}

selector = SelectKBest(score_func=f_classif, {{2}}=2)
X_new = selector.fit_transform(X, y)
chosen = X.columns[selector.get_support()]`,
    blanks: [
      ['SelectKBest'],
      ['f_classif'],
      ['k']
    ],
    explainEn: '`SelectKBest(f_classif, k=2)` performs univariate ANOVA F-test filtering; `selector.get_support()` returns the boolean mask of selected columns.',
    explainZh: '导入 `SelectKBest` 与 `f_classif`，选特征个数参数为 `k=2`。'
  },

  /* ==================== W05 CLUSTERING ==================== */
  {
    id: 'Q12', week: 'W05', type: 'mcq',
    stemEn: 'W05 Assignment Q4: Which linkage method in Agglomerative Hierarchical Clustering is best suited for **non-convex, curved, connected shapes (two interleaving Moons)**, and which is the best default for **compact spherical Blobs**?',
    stemZh: 'W05 作业第 4 题：在凝聚层次聚类中，哪种 Linkage 最适合捕捉**弯月形非凸连通结构（Moons）**，哪种最适合**紧凑球状簇（Blobs）**？',
    options: [
      'Moons: Single Linkage (`MIN`); Blobs: Ward’s Method',
      'Moons: Complete Linkage (`MAX`); Blobs: Single Linkage (`MIN`)',
      'Moons: Ward’s Method; Blobs: Single Linkage (`MIN`)',
      'Moons: Standard K-Means; Blobs: DBSCAN with tiny eps'
    ],
    correct: 0,
    explainEn: 'Single linkage merges by shortest pair distance, following connected curved manifolds (Moons). Ward minimizes within-cluster variance increase, ideal for spherical Gaussian blobs.',
    explainZh: 'Single Linkage 看最近两点距离，能顺着非凸弯月连通延伸；Ward 方法最小化簇内方差增量，最适合球状 Blobs。'
  },
  {
    id: 'Q13', week: 'W05', type: 'mcq',
    stemEn: 'How does **Bisecting K-Means** differ from standard K-Means, and why is it often preferred?',
    stemZh: 'Bisecting K-Means（二分 K-Means）与标准 K-Means 的机制差异及优势是什么？',
    options: [
      'It takes a top-down hierarchical splitting approach—starting with 1 cluster and repeatedly splitting a cluster into 2 via K-Means until K clusters—making it less susceptible to random centroid initialization.',
      'It eliminates the need to specify K and labels outliers as `-1`.',
      'It merges N singleton points bottom-up using Mahalanobis density.',
      'It uses L1 Lasso penalty to drop noisy columns automatically.'
    ],
    correct: 0,
    explainEn: 'W05 Assignment Q2 reference answer: Bisecting K-Means starts with all points in one cluster and iteratively bisects one cluster into two (K=2) until K clusters are reached, reducing sensitivity to random initial centroids.',
    explainZh: 'W05 作业 Q2 标准答案要点：自顶向下层次二分（从1个大簇开始每次用 K=2 切分一个簇直至 K 个簇），收敛到局部坏解的风险远低于一次性随机撒 K 个质心。'
  },
  {
    id: 'Q14', week: 'W05', type: 'code',
    stemEn: 'W05 Assignment Q3: Fit `DBSCAN` with radius `0.5` and minimum samples `5`, then count how many points are classified as **noise**:',
    stemZh: 'W05 作业第 3 题：使用 `eps=0.5, min_samples=5` 训练 `DBSCAN`，并统计被判为**噪声点**的样本个数：',
    codeTemplate: `from sklearn.cluster import {{0}}

db = DBSCAN({{1}}=0.5, min_samples=5).fit(X)
n_noise = (db.labels_ == {{2}}).sum()`,
    blanks: [
      ['DBSCAN'],
      ['eps'],
      ['-1']
    ],
    explainEn: 'In `sklearn.cluster.DBSCAN(eps=0.5, min_samples=5)`, noise points are assigned cluster label `-1` in `db.labels_`.',
    explainZh: '`DBSCAN` 邻域半径参数为 `eps`，所有噪声点的 `labels_` 固定编码为 `-1`！'
  },

  /* ==================== W07 CLASSIFICATION & ENSEMBLES ==================== */
  {
    id: 'Q15', week: 'W07', type: 'code',
    stemEn: 'Sample Final Problem 3(4) [8 pts!]: Write the `scikit-learn` import and model initialization for a Decision Tree classifier with a **maximum of 8 layers**:',
    stemZh: 'Sample Final 第三大题第(4)问原题（8分！）：写出导入决策树分类器并设置**最大深度为 8 层**的代码：',
    codeTemplate: `from sklearn.{{0}} import {{1}}

clf = DecisionTreeClassifier({{2}}=8, random_state=42)`,
    blanks: [
      ['tree'],
      ['DecisionTreeClassifier'],
      ['max_depth']
    ],
    explainEn: 'Exact full-credit answer for Sample Final P3(4): `from sklearn.tree import DecisionTreeClassifier` and `clf = DecisionTreeClassifier(max_depth=8)`.',
    explainZh: '白送 8 分的原题：模块是 `sklearn.tree`，类名 `DecisionTreeClassifier`，控制最大层数的超参数是 `max_depth=8`！'
  },
  {
    id: 'Q16', week: 'W07', type: 'calc',
    stemEn: 'Stacking Meta-Learner Hand-Calc (L6 Slide 53): Level-1 models predict probabilities $P_{\\text{LR}} = 0.70$ and $P_{\\text{Tree}} = 0.85$ for test customer B. The Level-2 logistic meta-model is $\\text{logit} = -4 + 3.0 \\times P_{\\text{LR}} + 2.0 \\times P_{\\text{Tree}}$. Compute the meta **logit** value before sigmoid.',
    stemZh: 'Stacking 二阶段推理手算（L6 P53）：测试样本 B 的一阶段预测为 $P_{\\text{LR}}=0.70, P_{\\text{Tree}}=0.85$，二阶段逻辑回归方程为 $\\text{logit} = -4 + 3.0 P_{\\text{LR}} + 2.0 P_{\\text{Tree}}$，求 `logit` 值。',
    answer: 0.8, tolerance: 0.01, unit: '',
    explainEn: '$\\text{logit}_B = -4 + 3.0(0.70) + 2.0(0.85) = -4 + 2.1 + 1.7 = 0.80$. Then $P(y=1) = 1/(1+e^{-0.8}) \\approx 0.69 > 0.5 \\implies \\hat{y}=1$.',
    explainZh: '代入：$-4 + 3.0\\times 0.70 + 2.0\\times 0.85 = -4 + 2.1 + 1.7 = 0.8$；过 Sigmoid 后 $P(y=1)\\approx 0.69$，判为正类 1。'
  },
  {
    id: 'Q17', week: 'W07', type: 'mcq',
    stemEn: 'Compare Bagging, Random Forest, AdaBoost, and Stacking:',
    stemZh: '对比四大集成学习算法（Bagging、Random Forest、AdaBoost、Stacking），下列描述完全准确的是：',
    options: [
      'Bagging builds parallel classifiers on bootstrap samples; Random Forest adds random feature subsetting at splits; AdaBoost trains sequentially by increasing weights on misclassified records; Stacking trains a Level-2 meta-model on heterogeneous Level-1 outputs.',
      'AdaBoost trains base classifiers in parallel and keeps base classifiers with error rate > 0.5.',
      'Stacking requires all Level-1 models to be identical decision stumps.',
      'Random Forest uses sequential gradient boosting without bootstrap sampling.'
    ],
    correct: 0,
    explainEn: 'In AdaBoost, misclassified records get higher weights in the next round, and any base classifier with error $> 0.5$ is discarded (weights reset to $1/n$). Stacking specifically exploits heterogeneity across different model families.',
    explainZh: 'Bagging 并行自举抽样；RF 在此基础上每次分裂随机抽特征子集；AdaBoost 串行调高错分样本权重（$\\varepsilon>0.5$ 则丢弃重置）；Stacking 用二层元模型融合异质基学习器。'
  },
  {
    id: 'Q18', week: 'W07', type: 'calc',
    stemEn: 'Cost Matrix Hand-Calc (L6 Slide 85): Given Cost Matrix $C(+,+)=-1,\\; C(+,-)=100,\\; C(-,+)=1,\\; C(-,-)=0$, and Confusion Matrix $TP=150,\\; FN=40,\\; FP=60,\\; TN=250$. Compute the **Total Cost** of this classifier.',
    stemZh: '代价矩阵总成本手算（L6 P85 原题）：代价矩阵 $C(+,+)=-1, C(+,-)=100, C(-,+)=1, C(-,-)=0$；模型 M1 的混淆矩阵为 $TP=150, FN=40, FP=60, TN=250$。求总代价 Total Cost。',
    answer: 3910, tolerance: 0.5, unit: '',
    explainEn: '$\\text{Total Cost} = 150\\times(-1) + 40\\times 100 + 60\\times 1 + 250\\times 0 = -150 + 4000 + 60 + 0 = 3910$. (Notice M2 with 90% accuracy & FN=45 had higher cost 4255!).',
    explainZh: '逐项相乘求和：$150\\times(-1) + 40\\times 100 + 60\\times 1 + 250\\times 0 = 3910$！漏检 `FN` 每错一个罚 100，主导总成本。'
  },
  {
    id: 'Q19', week: 'W07', type: 'mcq',
    stemEn: 'Which statement accurately characterizes Support Vector Machines (SVM)?',
    stemZh: '关于支持向量机（SVM）的性质，以下哪项正确？',
    options: [
      'SVM maximizes the margin between classes via a convex optimization problem (guaranteeing a global optimum), depends only on Support Vectors, and handles nonlinear boundaries via the Kernel Trick.',
      'Moving interior training points far away from the margin changes the SVM hyperplane.',
      'SVM objective function has many local minima just like deep neural networks.',
      'SVM does not require feature standardization because dot products are scale-invariant.'
    ],
    correct: 0,
    explainEn: 'Slide 64 & 72: SVM decision boundary depends ONLY on support vectors; its quadratic objective is convex (every local minimum is global); kernel trick computes inner products implicitly in high-dim space.',
    explainZh: 'SVM 三大招牌特征：① 最大化分类间隔，边界仅由支持向量决定；② 凸二次规划无局部最优陷阱；③ 核技巧隐式映射解决非线性可分问题（使用前需做特征标准化）。'
  },

  /* ==================== W08 TIME SERIES I ==================== */
  {
    id: 'Q20', week: 'W08', type: 'calc',
    stemEn: 'SES Hand-Calc (L8 Slide 24 & 26): Observed demand at $t=1$ is $Y_1 = 200$ (initialize $L_1 = Y_1 = 200$), and at $t=2$ is $Y_2 = 250$. Using Simple Exponential Smoothing with $\\alpha = 0.2$, what is the forecast $F_3$ for $t=3$?',
    stemZh: '指数平滑手算（L8 P24/26）：已知 $Y_1=200$（初始化 $L_1=Y_1=200$），$Y_2=250$，平滑系数 $\\alpha=0.2$，求第 3 期预测值 $F_3$。',
    answer: 210, tolerance: 0.1, unit: '',
    explainEn: '$F_3 = L_2 = (1 - \\alpha)L_1 + \\alpha Y_2 = 0.8 \\times 200 + 0.2 \\times 250 = 160 + 50 = 210$ (equivalently $200 + 0.2(250-200) = 210$).',
    explainZh: '$F_3 = L_2 = L_1 + \\alpha(Y_2 - L_1) = 200 + 0.2\\times(250 - 200) = 210$。'
  },
  {
    id: 'Q21', week: 'W08', type: 'mcq',
    stemEn: 'Match the business time series to the appropriate `ETS(Error, Trend, Seasonality)` model:',
    stemZh: '将时间序列特征与对应的 ETS 平滑模型精确匹配：',
    options: [
      'No trend, no seasonality → SES `ETS(A,N,N)`; Linear trend only → Holt-Linear `ETS(A,A,N)` (or Double MA); Both trend & monthly seasonality → Holt-Winters `ETS(A,A,A)`.',
      'Strong upward trend & seasonality → Simple Moving Average with large window.',
      'Exponential growth percentage → linear regression without log transformation.',
      'Holt-Winters cannot model quarterly or monthly seasonal cycles.'
    ],
    correct: 0,
    explainEn: 'L8 Slide 37: SES = `ETS(A,N,N)`; Holt-Linear = `ETS(A,A,N)`; Damped Holt = `ETS(A,Ad,N)`; Holt-Winters = `ETS(A,A,A)`.',
    explainZh: '无趋势无季节选 SES `ETS(A,N,N)`；仅线性趋势选 Holt-Linear `ETS(A,A,N)` 或双重移动平均；趋势+季节并存选 Holt-Winters `ETS(A,A,A)`。'
  },
  {
    id: 'Q22', week: 'W08', type: 'mcq',
    stemEn: 'An analyst fits a linearized exponential trend regression $\\ln(Y_t) = 4.20 + 0.06 t$ on quarterly revenue. How should the slope $b = 0.06$ be interpreted?',
    stemZh: '对季度营收拟合指数趋势的对数线性化方程 $\\ln(Y_t) = 4.20 + 0.06 t$，斜率 $0.06$ 的商业含义是？',
    options: [
      'Revenue increases by approximately 6% per quarter (constant percentage growth).',
      'Revenue increases by a constant $0.06 million dollars per quarter.',
      'Revenue is stationary white noise with variance 0.06.',
      'Seasonality cycle length is 6 quarters.'
    ],
    correct: 0,
    explainEn: 'L8 Slide 41: Exponential trend $Y_t = c e^{bt} u_t \\implies \\ln(Y_t) = a + bt + e_t$, appropriate for constant percentage change per period; $b = 0.06 \\approx +6\\%$ per period.',
    explainZh: 'L8 Slide 41 原话：取自然对数后 $\\ln(Y_t)=a+bt$ 的斜率 $b$ 代表**每期恒定百分比增长率**，$b=0.06$ 即每季度约增长 $6\\%$。'
  },

  /* ==================== W09 TIME SERIES II (ARIMA) ==================== */
  {
    id: 'Q23', week: 'W09', type: 'mcq',
    stemEn: 'Sample Final Q5(1) [5 pts]: When forecasting 5-year daily Bitcoin prices (`Close_t`, which surged dramatically) with an Autoregressive (AR) model, should you model `(a) Close_t` or `(b) first-differenced D_Close_t = Close_t - Close_{t-1}`?',
    stemZh: 'Sample Final 第五大题第(1)问原题（5分）：对比特币暴涨 5 年的日收盘价用自回归（AR）预测，应选 `(a) 原始 Close_t` 还是 `(b) 一阶差分 D_Close_t`？为什么？',
    options: [
      '(b) `D_Close_t`, because raw Bitcoin prices contain a strong non-stationary trend / random walk, whereas AR models require a stationary series (constant mean & variance), which first-order differencing achieves by removing the trend.',
      '(a) `Close_t`, because differencing introduces non-stationarity and destroys autocorrelation.',
      '(a) `Close_t`, because KPSS test rejects stationarity only on differenced returns.',
      'Neither; AR models only accept categorical binary targets.'
    ],
    correct: 0,
    explainEn: 'AR models assume weak stationarity (time-invariant mean, variance, autocovariance). Raw `Close_t` is non-stationary with dramatic trend; first-order differencing removes stochastic/linear trend (`d=1`).',
    explainZh: '满分采分关键词：① 自回归模型要求序列**平稳（Stationary：均值与方差恒定）**；② 原始比特币价格具有剧烈趋势/随机游走（Non-stationary）；③ 一阶差分可消除趋势使序列平稳（De-trend）。'
  },
  {
    id: 'Q24', week: 'W09', type: 'mcq',
    stemEn: 'In Tutorial 9 (Box-Jenkins ARIMA pipeline), which diagnostic plots identify the non-seasonal AR order $p$ and MA order $q$, and what is the null hypothesis $H_0$ of the **KPSS** stationarity test?',
    stemZh: '在 ARIMA 建模流程中，分别用什么图确定自回归阶数 $p$ 和移动平均阶数 $q$？以及 **KPSS 检验**的原假设 $H_0$ 是什么？',
    options: [
      'Use **PACF** to determine AR($p$), **ACF** to determine MA($q$); in KPSS test, $H_0$ is that the series **IS stationary** ($p < 0.05$ rejects stationarity).',
      'Use **ACF** to determine AR($p$), **PACF** to determine MA($q$); in KPSS test, $H_0$ is non-stationary.',
      'Use ROC curve for $p$ and Boxplot for $q$; KPSS tests normality of residuals.',
      'Both $p$ and $q$ equal the seasonal cycle $m=12$.'
    ],
    correct: 0,
    explainEn: 'Tutorial 9 & L9 Slides 28–33: PACF cuts off at lag $p$ for AR($p$); ACF cuts off at lag $q$ for MA($q$). In KPSS, $H_0$: process is trend/level stationary (small p-value means NON-stationary!).',
    explainZh: '必背铁律：**PACF 定 AR($p$)，ACF 定 MA($q$)**；且 **KPSS 检验的 $H_0$ 是序列平稳**（与 ADF 相反！若 $p < 0.05$ 说明拒绝平稳，还需继续差分或变换）。'
  },
  {
    id: 'Q25', week: 'W09', type: 'code',
    stemEn: 'Sample Final Q5(2) / Tutorial 9: Fit an `ARIMA(2, 1, 0)` (an AR(2) model with first-order differencing) on `df["Close"]` and generate forecasts for the next **5** trading days:',
    stemZh: '补全 Sample Final Q5(2) 核心预测代码：对 `df["Close"]` 拟合带一阶差分的自回归模型 `ARIMA(2, 1, 0)` 并向后预测 **5** 个交易日：',
    codeTemplate: `from statsmodels.tsa.arima.model import {{0}}

model = ARIMA(df['Close'], {{1}}=(2, 1, 0))
model_fit = model.fit()
pred_5 = model_fit.{{2}}(5).round(2)`,
    blanks: [
      ['ARIMA'],
      ['order'],
      ['forecast']
    ],
    explainEn: '`from statsmodels.tsa.arima.model import ARIMA`, specify `(p,d,q)` via `order=(2, 1, 0)`, fit, and call `.forecast(5)`.',
    explainZh: '导入 `ARIMA`，阶数参数名为 `order=(2, 1, 0)`（$d=1$ 自动在内部做一阶差分并把预测值还原回原始价格尺度！），预测未来 5 步调用 `.forecast(5)`。'
  },

  /* ==================== W10 DEEP LEARNING ==================== */
  {
    id: 'Q26', week: 'W10', type: 'mcq',
    stemEn: 'Why can a single-layer Perceptron NOT solve the **XOR** logical problem, and how do Multi-Layer Feed-Forward Neural Networks overcome this?',
    stemZh: '为什么单层感知机无法解决 **XOR（异或）**问题，多层前馈神经网络如何突破这一限制？',
    options: [
      'A single Perceptron only forms a single linear hyperplane, while XOR is not linearly separable; adding hidden layers with nonlinear activation functions (e.g., ReLU/Sigmoid) learns nonlinear feature transformations.',
      'XOR has infinite classes requiring Softmax without hidden layers.',
      'Replacing gradient descent with simple moving average solves XOR in a single linear neuron.',
      'Perceptrons fail on AND and OR gates as well.'
    ],
    correct: 0,
    explainEn: 'L10 Slides 14–19 & 30: Single perceptron = linear boundary (solves AND/OR, fails XOR). Hidden layer + nonlinear activation gates create piecewise/smooth nonlinear decision regions.',
    explainZh: '单层感知机只能切一条直线，而 XOR 正负样本对角交错线性不可分；加入**隐藏层 + 非线性激活函数**即可组合出非线性决策边界。'
  },
  {
    id: 'Q27', week: 'W10', type: 'mcq',
    stemEn: 'According to Lecture 10 (Slides 64, 121, 137), which statement about **RNN/LSTM** and **CNN** architectures is completely true?',
    stemZh: '根据第 10 周深度学习课件，下列关于 **RNN/LSTM** 与 **CNN** 架构的判断完全正确的是：',
    options: [
      'Vanilla RNN suffers from vanishing gradients / forgetting distant history (solved by LSTM gates); CNN automatically preserves 2D spatial locality on images, and ONLY its CONV and Fully Connected layers have trainable parameters.',
      'Max Pooling and Flatten layers contain 90% of trainable weights in a CNN.',
      'PCA + SVM outperforms CNN on raw images because flattening pixels preserves 2D local edges.',
      'When normalizing time series for LSTM, mean and std must be computed over the combined train + test dataset.'
    ],
    correct: 0,
    explainEn: 'Tutorial 10 warns: normalize ONLY with `data[:TRAIN_SPLIT]` mean/std! Slide 121: PCA/SVM ignore 2D spatial structure & rely on handcrafted features. Slide 137: Layers with parameters in CNN = CONV & Fully Connected.',
    explainZh: '三处必考细节全覆盖：① LSTM 门控解决普通 RNN 梯度消失与长程遗忘；② CNN 保留图像二维局部空间特征，且**只有卷积层（CONV）和全连接层（FC）有可训练参数**（MaxPool/ReLU/Flatten 零参数）；③ LSTM 归一化均值标准差**只能用训练集算**！'
  },
  {
    id: 'Q28', week: 'W10', type: 'calc',
    stemEn: 'Tutorial 10 Sequence Window Hand-Calc: Weather data is recorded once every **1 hour** (24 observations per day). If you use the past **5 days** of observations as input window to forecast temperature 6 hours ahead, what is `history_size` (number of time steps per window)?',
    stemZh: 'Tutorial 10 滑窗大小手算：气象数据每 **1 小时**采集 1 条（每天 24 条），若使用过去 **5 天**的历史窗口预测未来 6 小时气温，输入窗口长度 `history_size` 是多少？',
    answer: 120, tolerance: 0.1, unit: 'steps',
    explainEn: '1 observation/hour $\\times$ 24 hours/day $\\times$ 5 days $= 120$ observations per input window.',
    explainZh: 'Tutorial 10 原例：$5 \\text{ days} \\times 24 \\text{ hours/day} = 120$ 个时间步。'
  },

  /* ==================== W11 MODEL ASSESSMENT & SELECTION ==================== */
  {
    id: 'Q29', week: 'W11', type: 'calc',
    stemEn: 'Sample Final Problem 3(1) [2 pts]: The full decision tree in Figure 1 has **$k = 6$ leaf nodes**, makes **0 misclassifications** on the $N_{\\text{train}} = 15$ training instances, and uses a complexity penalty of **$W = 1$ per leaf node**. What is the **pessimistic error rate** (as a decimal)?',
    stemZh: 'Sample Final 第三大题第(1)问原题：图 1 完整决策树共有 **6 个叶节点**，在 15 条训练样本上训练误判数为 0，每个叶节点惩罚 $W=1$，求其**悲观误差率**（写小数，如 0.25）。',
    answer: 0.40, tolerance: 0.005, unit: '',
    explainEn: 'Training error $= 0/15 = 0$. Pessimistic error $= (E_{\\text{train}} + W \\times k) / N_{\\text{train}} = (0 + 1 \\times 6) / 15 = 6/15 = 0.40$ (40%).',
    explainZh: '套公式 $e_{\\text{gen}} = (0 + 1 \\times 6)/15 = 6/15 = 0.40$！最容易错的是把 6 个叶节点数漏成 5 个（Level 3 有 3 个叶，Level 4 有 1 个叶，Level 5 有 2 个叶，共 6 个！）。'
  },
  {
    id: 'Q30', week: 'W11', type: 'calc',
    stemEn: 'Sample Final Problem 3(2) [2 pts]: Evaluate the same full decision tree on the Validation Set ($N_{\\text{val}} = 15$): `(0,0,0,1): +4`, `(0,0,1,1): +3`, `(0,1,0,0): -1`, `(0,1,1,0): -2`, `(1,0,0,0): +2`, `(1,0,0,1): +3`. How many validation instances are **misclassified** (enter integer count 0–15)?',
    stemZh: 'Sample Final 第三大题第(2)问原题：用该完整树预测验证集（共 15 条）：`(0,0,0,1)` 有 4 个 `+`，`(0,0,1,1)` 有 3 个 `+`，`(0,1,0,0)` 有 1 个 `-`，`(0,1,1,0)` 有 2 个 `-`，`(1,0,0,0)` 有 2 个 `+`，`(1,0,0,1)` 有 3 个 `+`。共**误判多少条样本**（填整数个数）？',
    answer: 7, tolerance: 0.1, unit: 'records',
    explainEn: 'Trace each row: `(0,0,0,1)` goes A=0→B=0→C=0→D=1 ⇒ predicts `-` (4 `+` wrong!); `(0,0,1,1)` goes A=0→B=0→C=1 ⇒ predicts `-` (3 `+` wrong!); `(0,1,0,0)` & `(0,1,1,0)` go A=0→B=1 ⇒ `-` (correct); `(1,0,0,0)` & `(1,0,0,1)` go A=1→B=0 ⇒ `+` (correct). Total errors = $4 + 3 = 7$ (validation error rate $= 7/15 \\approx 46.67\\%$).',
    explainZh: '逐行走树：前两行 `(0,0,0,1)`（走 D=1 判 `-`，错 4 个）和 `(0,0,1,1)`（走 C=1 判 `-`，错 3 个）全部预测反了，后四行全对，因此共错 $4+3=7$ 条，验证误差率 $= 7/15 \\approx 0.4667$！若把 C 和 D 剪枝为叶 `+`，验证误差直接降为 $0/15$！'
  },
  {
    id: 'Q31', week: 'W11', type: 'mcq',
    stemEn: 'Why is standard random K-Fold Cross-Validation INVALID for evaluating time-series forecasting, and how does **Rolling Forecasting** fix it?',
    stemZh: '为什么普通随机 K 折交叉验证不能用于时间序列预测评估，**Rolling Forecasting（滚动预测）**如何解决？',
    options: [
      'Random K-Fold uses future observations to train models predicting past folds (temporal data leakage); Rolling Forecasting strictly trains on historical window $[1..t]$ to forecast future $t+1$, rolling the origin forward chronologically.',
      'Random K-Fold cannot compute RMSE or MAE.',
      'Rolling Forecasting shuffles dates randomly at every iteration to balance seasonality.',
      'K-Fold only works when K exceeds sample size N.'
    ],
    correct: 0,
    explainEn: 'L11 Slides 33–35 & Sample Final Q5(3): We care strictly about future forecasting performance; rolling origin preserves causal time order at every evaluation step.',
    explainZh: '随机 K-Fold 会把未来时刻分进训练集去预测过去（时间穿越泄露）；滚动预测每次只用 $\\le t$ 的历史预测 $t+1$，真实还原线上逐日预测场景。'
  },
  {
    id: 'Q32', week: 'W11', type: 'code',
    stemEn: 'Tutorial 11 Section 3: Use `GridSearchCV` with 5-fold cross-validation to automatically tune `C` and `gamma` for an `SVC` model:',
    stemZh: '补全 Tutorial 11 超参数自动调优代码：使用 5 折 `GridSearchCV` 搜索 `SVC` 的最优 `C` 与 `gamma`：',
    codeTemplate: `from sklearn.model_selection import {{0}}
from sklearn.svm import SVC

param_grid = {'C': [0.1, 1, 10], 'gamma': [0.01, 0.1]}
grid = GridSearchCV(SVC(), {{1}}, {{2}}=5)
grid.fit(X_train, y_train)`,
    blanks: [
      ['GridSearchCV'],
      ['param_grid'],
      ['cv']
    ],
    explainEn: '`GridSearchCV(estimator, param_grid, cv=5)` runs exhaustive cross-validated search; access `grid.best_params_` and `grid.best_estimator_`.',
    explainZh: '导入 `GridSearchCV`，传入模型与参数字典 `param_grid`，折数参数为 `cv=5`。'
  }
];
