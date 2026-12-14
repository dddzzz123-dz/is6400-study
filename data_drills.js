/* ==========================================================================
   04 · 题库 (32 EXAM-ALIGNED DRILLS: HAND-CALC, PYTHON CODE-FILL, CONCEPT MCQ)
   Covers W02–W11 lecture slides, in-class quizzes, tutorials, assignments, and Sample Final.
   ========================================================================== */

window.DRILLS_DATA = [
  /* ==================== W02 REGRESSION & REGULARIZATION ==================== */
  {
    id: 'Q01', week: 'W02', type: 'calc',
    source: 'W02 PPT P.37', slideWeek: 'W02', slidePage: 37,
    stemEn: 'Gradient Descent: Minimize $y = (x + 5)^2$ starting from initial $x_0 = -3$ with learning rate $\\eta = 0.2$. What is the updated value $x_1$ after ONE iteration?',
    stemZh: '梯度下降一步手算：最小化 $y=(x+5)^2$，初值 $x_0=-3$，学习率 $\\eta=0.2$，迭代一步后的 $x_1$ 等于多少？',
    answer: -3.8, tolerance: 0.02, unit: '',
    explainEn: 'Derivative $dy/dx = 2(x+5)$. At $x_0 = -3$, gradient $= 2(-3+5) = 4$. Update: $x_1 = x_0 - \\eta \\cdot 4 = -3 - 0.2(4) = -3.8$.',
    explainZh: '导数 $f\'(x)=2(x+5)$，在 $x_0=-3$ 处梯度为 $4$；更新 $x_1 = -3 - 0.2 \\times 4 = -3.8$。'
  },
  {
    id: 'Q02', week: 'W02', type: 'mcq',
    source: 'W02 PPT P.25 · 作业 Q4', slideWeek: 'W02', slidePage: 25,
    stemEn: 'In Airbnb multiple linear regression, categorical variable `cancellation_policy` has 3 levels (`flexible`, `moderate`, `strict`). If `flexible` is the reference category and the dummy coefficient on `strict` is $+0.18$ (target is `log_price`), what does $+0.18$ mean?',
    stemZh: '多元线性回归中，`cancellation_policy` 有 3 个水平，以 `flexible` 为基准类，`strict` 哑变量系数为 $+0.18$（因变量为 `log_price`），其含义是？',
    options: [
      'Holding all other predictors constant, listings with `strict` policy have an expected `log_price` 0.18 higher than `flexible` listings.',
      'Listings with `strict` policy have an expected `log_price` 0.18 higher than the average of all listings.',
      'We must include 3 dummy variables plus an intercept to avoid multicollinearity.',
      '`strict` causes an 18% drop in booking demand.'
    ],
    correct: 0,
    explainEn: 'With $k=3$ categories and an intercept, use $k-1=2$ dummies. Each dummy coefficient is interpreted relative to the omitted baseline category (`flexible`), holding other variables constant.',
    explainZh: '$k$ 个类别含截距项时引入 $k-1$ 个哑变量；系数表示控制其他变量不变时，相对于基准组（`flexible`）的期望差值。'
  },
  {
    id: 'Q03', week: 'W02', type: 'mcq',
    source: 'W02 PPT P.49 · 作业 Q3', slideWeek: 'W02', slidePage: 49,
    stemEn: 'Comparing Ridge (L2) and Lasso (L1) regularization when fitting a high-degree polynomial regression:',
    stemZh: '关于高阶多项式回归中的 Ridge (L2) 与 Lasso (L1) 正则化，下列说法正确的是：',
    options: [
      'Lasso uses $\\alpha \\sum |\\beta_j|$ and can force irrelevant coefficients to exact 0, whereas Ridge uses $\\alpha \\sum \\beta_j^2$ and shrinks coefficients toward 0 without exact sparsity.',
      'Increasing penalty $\\alpha \\to \\infty$ reduces bias and increases variance.',
      'Optimal hyperparameter $\\alpha$ should be chosen by minimizing training MSE.',
      'Ridge forces most coefficients to exact zero while Lasso never zeroes out weights.'
    ],
    correct: 0,
    explainEn: 'Lasso (L1) induces sparse solutions (exact 0s). Ridge (L2) shrinks correlated weights smoothly. $\\alpha$ must be selected on validation / CV error rather than training MSE.',
    explainZh: 'Lasso (L1) 可将冗余特征系数压缩为 0；Ridge (L2) 平滑收缩系数但不置零。超参数 $\\alpha$ 需通过验证集或交叉验证选取。'
  },
  {
    id: 'Q04', week: 'W02', type: 'code',
    source: 'W02 PPT P.50 · 作业 Q2', slideWeek: 'W02', slidePage: 50,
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
    source: 'W03 PPT P.8 · 作业 Q1', slideWeek: 'W03', slidePage: 8,
    stemEn: 'What are the attribute types of `(zip_code, cancellation_policy, temperature_Celsius, transaction_amount_HKD)` respectively?',
    stemZh: '`邮政编码、取消政策(flex < mod < strict)、摄氏温度、交易金额(HKD)` 依次属于什么属性类型？',
    options: [
      'Nominal, Ordinal, Interval, Ratio',
      'Ratio, Nominal, Interval, Ratio',
      'Nominal, Nominal, Ratio, Ratio',
      'Ordinal, Ordinal, Interval, Interval'
    ],
    correct: 0,
    explainEn: 'Zip code distinguishes categories (Nominal); policy has rank order (Ordinal); °C has equal intervals without true zero (Interval); HKD amount has a true zero and meaningful ratios (Ratio).',
    explainZh: '邮编仅区分地区（Nominal）；取消政策有顺序（Ordinal）；摄氏度无绝对零点（Interval）；交易金额有绝对零点且可算比例（Ratio）。'
  },
  {
    id: 'Q06', week: 'W03', type: 'calc',
    source: 'W03 PPT P.46', slideWeek: 'W03', slidePage: 46,
    stemEn: 'Association Rule Lift: Among 100 transactions, 20 contain Tea, 90 contain Coffee, and 15 contain BOTH Tea and Coffee. Compute the **Lift** of rule $\\{\\text{Tea}\\} \\to \\{\\text{Coffee}\\}$ (round to 3 decimals).',
    stemZh: '关联规则手算：100 笔交易中，买茶 20 笔，买咖啡 90 笔，同时买茶和咖啡 15 笔。求规则 $\\{\\text{Tea}\\}\\to\\{\\text{Coffee}\\}$ 的 **Lift**（保留三位小数）。',
    answer: 0.833, tolerance: 0.015, unit: '',
    explainEn: 'Confidence $c(\\text{Tea}\\to\\text{Coffee}) = 15/20 = 0.75$. Support $s(\\text{Coffee}) = 90/100 = 0.90$. $\\text{Lift} = 0.75 / 0.90 = 0.833 < 1$ (negative correlation despite 0.75 confidence).',
    explainZh: '$\\text{Confidence}=15/20=0.75$，$s(\\text{Coffee})=90/100=0.90$，$\\text{Lift}=0.75/0.90=0.833 < 1$（负相关）。'
  },
  {
    id: 'Q07', week: 'W03', type: 'code',
    source: 'W03 PPT P.26 · Sample Final Q1', slideWeek: 'W03', slidePage: 26, samplePage: 1,
    stemEn: 'Count missing values in column `"Churn"` and compute the Interquartile Range (IQR) of `"LastTransaction"`:',
    stemZh: '补全代码：统计 `"Churn"` 列缺失行数，并计算 `"LastTransaction"` 列的四分位距 IQR：',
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
    source: 'W03 PPT P.26 · Tutorial', slideWeek: 'W03', slidePage: 26,
    stemEn: 'For a heavily right-skewed variable with extreme upper outliers (such as housing price or transaction amount), which pair of outlier detector and feature scaler is most robust?',
    stemZh: '对于严重右偏且含极端高值离群点的变量，最稳健的异常检测与缩放组合是？',
    options: [
      'IQR fence ($[Q_1 - 1.5\\text{IQR}, Q_3 + 1.5\\text{IQR}]$) + `RobustScaler` (median & IQR)',
      'Z-score ($|z|>3$) + `StandardScaler` (mean & std)',
      'Mean imputation + `MaxAbsScaler`',
      'Replacing all values above the mean with 0'
    ],
    correct: 0,
    explainEn: 'Mean and standard deviation are sensitive to extreme outliers. Median and IQR (`RobustScaler`) are resistant to tail distortion.',
    explainZh: '均值与标准差易受极端值拉偏；基于中位数与四分位距的 IQR 边界与 `RobustScaler` 对离群值更稳健。'
  },

  /* ==================== W04 FEATURE ENGINEERING & PCA ==================== */
  {
    id: 'Q09', week: 'W04', type: 'calc',
    source: 'W04 PPT Quiz P.44', slideWeek: 'W04', slidePage: 44,
    stemEn: 'A parent node of 150 Iris records is split by sepal length into Set 1 (`Setosa`: 50, `Non-Setosa`: 10) and Set 2 (`Setosa`: 0, `Non-Setosa`: 90). Compute the weighted **Gini_split** after splitting.',
    stemZh: '150 条样本分裂为 Set 1（Setosa=50, Non-Setosa=10）和 Set 2（Setosa=0, Non-Setosa=90），求分裂后的加权 **Gini_split**。',
    answer: 0.111, tolerance: 0.005, unit: '',
    explainEn: '$\\text{Gini}(\\text{Set 1}) = 1 - (50/60)^2 - (10/60)^2 = 10/36 \\approx 0.2778$. $\\text{Gini}(\\text{Set 2}) = 1 - 0^2 - 1^2 = 0$. Weighted $\\text{Gini}_{\\text{split}} = (60/150)\\times(10/36) + (90/150)\\times 0 = 1/9 \\approx 0.1111$.',
    explainZh: '$\\text{Gini}_1 = 1-(5/6)^2-(1/6)^2 = 10/36$，$\\text{Gini}_2 = 0$；按样本数加权：$(60/150)\\times(10/36) = 1/9 \\approx 0.111$。'
  },
  {
    id: 'Q10', week: 'W04', type: 'mcq',
    source: 'W04 PPT P.49', slideWeek: 'W04', slidePage: 49,
    stemEn: 'What is the fundamental difference between **Feature Selection** (e.g., `SelectKBest`, `RFE`) and **Feature Reduction** (e.g., `PCA`)?',
    stemZh: '特征选择（Feature Selection）与特征降维（Feature Reduction，如 PCA）的本质区别是？',
    options: [
      'Feature Selection retains a discrete subset of original features, whereas PCA combines ALL original features linearly into new orthogonal components.',
      'PCA is a supervised Wrapper model that requires class labels $y$, whereas `RFE` is unsupervised.',
      'Feature Selection creates uncorrelated orthogonal axes ordered by eigenvalues.',
      'PCA drops low-variance original columns without transforming the kept columns.'
    ],
    correct: 0,
    explainEn: 'Feature Selection picks a subset of original columns; PCA is an unsupervised linear projection combining all original attributes into orthogonal components ordered by explained variance.',
    explainZh: '特征选择保留原始特征子集；PCA 是无监督线性投影，由全部原始特征线性组合出正交主成分。'
  },
  {
    id: 'Q11', week: 'W04', type: 'code',
    source: 'W04 PPT P.50 · 作业 Q1', slideWeek: 'W04', slidePage: 50,
    stemEn: 'Use ANOVA F-test (`f_classif`) in `SelectKBest` (a Filter model) to select the top 2 features on `(X, y)`:',
    stemZh: '使用 Filter 模型 `SelectKBest` 搭配方差分析 `f_classif` 选出前 2 个特征：',
    codeTemplate: `from sklearn.feature_selection import {{0}}, {{1}}

selector = SelectKBest(score_func=f_classif, {{2}}=2)
X_new = selector.fit_transform(X, y)
chosen = X.columns[selector.get_support()]`,
    blanks: [
      ['SelectKBest'],
      ['f_classif'],
      ['k']
    ],
    explainEn: '`SelectKBest(score_func=f_classif, k=2)` performs univariate ANOVA F-test filtering; `selector.get_support()` returns the boolean mask.',
    explainZh: '导入 `SelectKBest` 与 `f_classif`，特征数量参数为 `k=2`。'
  },

  /* ==================== W05 CLUSTERING ==================== */
  {
    id: 'Q12', week: 'W05', type: 'mcq',
    source: 'W05 PPT P.55 · 作业 Q4', slideWeek: 'W05', slidePage: 55,
    stemEn: 'Which linkage method in Agglomerative Hierarchical Clustering is best suited for **non-convex, curved, connected shapes (two interleaving Moons)**, and which is the standard choice for **compact spherical Blobs**?',
    stemZh: '在凝聚层次聚类中，哪种 Linkage 适合**弯月形非凸连通结构（Moons）**，哪种适合**紧凑球状簇（Blobs）**？',
    options: [
      'Moons: Single Linkage (`MIN`); Blobs: Ward’s Method',
      'Moons: Complete Linkage (`MAX`); Blobs: Single Linkage (`MIN`)',
      'Moons: Ward’s Method; Blobs: Single Linkage (`MIN`)',
      'Moons: Standard K-Means; Blobs: DBSCAN with tiny eps'
    ],
    correct: 0,
    explainEn: 'Single linkage merges by shortest pair distance, following connected curved manifolds (Moons). Ward minimizes within-cluster variance increase, suited for spherical blobs.',
    explainZh: 'Single Linkage 按最近邻距离合并，可沿非凸弯月连通延伸；Ward 最小化簇内方差增量，适合球状簇。'
  },
  {
    id: 'Q13', week: 'W05', type: 'mcq',
    source: 'W05 PPT P.39 · 作业 Q2', slideWeek: 'W05', slidePage: 39,
    stemEn: 'How does **Bisecting K-Means** differ from standard K-Means, and what is its advantage?',
    stemZh: 'Bisecting K-Means（二分 K-Means）与标准 K-Means 的机制差异及优势是什么？',
    options: [
      'It takes a top-down splitting approach—starting with 1 cluster and repeatedly splitting a cluster into 2 via K-Means until K clusters—making it less susceptible to random centroid initialization.',
      'It eliminates the need to specify K and labels outliers as `-1`.',
      'It merges N singleton points bottom-up using Mahalanobis density.',
      'It uses L1 Lasso penalty to drop noisy columns automatically.'
    ],
    correct: 0,
    explainEn: 'Bisecting K-Means starts with all points in one cluster and iteratively bisects one cluster into two (K=2) until K clusters are reached, reducing sensitivity to random initial centroids.',
    explainZh: '自顶向下每次对单个簇做 K=2 切分直至得到 K 个簇，降低了随机初始质心导致的局部次优风险。'
  },
  {
    id: 'Q14', week: 'W05', type: 'code',
    source: 'W05 PPT P.63 · 作业 Q3', slideWeek: 'W05', slidePage: 63,
    stemEn: 'Fit `DBSCAN` with radius `0.5` and minimum samples `5`, then count how many points are classified as **noise**:',
    stemZh: '使用 `eps=0.5, min_samples=5` 训练 `DBSCAN`，并统计被判为**噪声点**的样本个数：',
    codeTemplate: `from sklearn.cluster import {{0}}

db = DBSCAN({{1}}=0.5, min_samples=5).fit(X)
n_noise = (db.labels_ == {{2}}).sum()`,
    blanks: [
      ['DBSCAN'],
      ['eps'],
      ['-1']
    ],
    explainEn: 'In `sklearn.cluster.DBSCAN(eps=0.5, min_samples=5)`, noise points are assigned cluster label `-1` in `db.labels_`.',
    explainZh: '`DBSCAN` 邻域半径参数为 `eps`，噪声点在 `labels_` 中编码为 `-1`。'
  },

  /* ==================== W07 CLASSIFICATION & ENSEMBLES ==================== */
  {
    id: 'Q15', week: 'W07', type: 'code',
    source: 'W11 PPT P.22 · Sample Final P3(4)', slideWeek: 'W11', slidePage: 22, samplePage: 2,
    stemEn: 'Write the `scikit-learn` import and model initialization for a Decision Tree classifier with a **maximum of 8 layers**:',
    stemZh: '写出导入决策树分类器并设置**最大深度为 8 层**的代码：',
    codeTemplate: `from sklearn.{{0}} import {{1}}

clf = DecisionTreeClassifier({{2}}=8, random_state=42)`,
    blanks: [
      ['tree'],
      ['DecisionTreeClassifier'],
      ['max_depth']
    ],
    explainEn: '`from sklearn.tree import DecisionTreeClassifier` and `clf = DecisionTreeClassifier(max_depth=8)`.',
    explainZh: '模块为 `sklearn.tree`，类名 `DecisionTreeClassifier`，最大深度参数为 `max_depth=8`。'
  },
  {
    id: 'Q16', week: 'W07', type: 'calc',
    source: 'W07 PPT P.53', slideWeek: 'W07', slidePage: 53,
    stemEn: 'Stacking Meta-Learner: Level-1 models predict probabilities $P_{\\text{LR}} = 0.70$ and $P_{\\text{Tree}} = 0.85$ for test customer B. The Level-2 logistic meta-model is $\\text{logit} = -4 + 3.0 \\times P_{\\text{LR}} + 2.0 \\times P_{\\text{Tree}}$. Compute the meta **logit** value before sigmoid.',
    stemZh: 'Stacking 二阶段手算：测试样本 B 的一阶段预测为 $P_{\\text{LR}}=0.70, P_{\\text{Tree}}=0.85$，二阶段逻辑回归为 $\\text{logit} = -4 + 3.0 P_{\\text{LR}} + 2.0 P_{\\text{Tree}}$，求 `logit` 值。',
    answer: 0.8, tolerance: 0.01, unit: '',
    explainEn: '$\\text{logit}_B = -4 + 3.0(0.70) + 2.0(0.85) = -4 + 2.1 + 1.7 = 0.80$. Then $P(y=1) = 1/(1+e^{-0.8}) \\approx 0.69 > 0.5 \\implies \\hat{y}=1$.',
    explainZh: '代入：$-4 + 3.0\\times 0.70 + 2.0\\times 0.85 = 0.8$；经 Sigmoid 变换 $P(y=1)\\approx 0.69 > 0.5$，判为正类。'
  },
  {
    id: 'Q17', week: 'W07', type: 'mcq',
    source: 'W07 PPT P.49', slideWeek: 'W07', slidePage: 49,
    stemEn: 'Compare Bagging, Random Forest, AdaBoost, and Stacking:',
    stemZh: '对比 Bagging、Random Forest、AdaBoost 与 Stacking，下列描述准确的是：',
    options: [
      'Bagging builds parallel classifiers on bootstrap samples; Random Forest adds random feature subsetting at splits; AdaBoost trains sequentially by increasing weights on misclassified records; Stacking trains a Level-2 meta-model on heterogeneous Level-1 outputs.',
      'AdaBoost trains base classifiers in parallel and keeps base classifiers with error rate > 0.5.',
      'Stacking requires all Level-1 models to be identical decision stumps.',
      'Random Forest uses sequential gradient boosting without bootstrap sampling.'
    ],
    correct: 0,
    explainEn: 'In AdaBoost, misclassified records receive higher weights in the next round, and base classifiers with error $> 0.5$ are discarded. Stacking combines heterogeneous base models via a meta-learner.',
    explainZh: 'Bagging 并行自举抽样；RF 在分裂时随机抽特征子集；AdaBoost 串行调高错分样本权重（误差 $>0.5$ 则丢弃）；Stacking 用二层元模型融合异质基模型。'
  },
  {
    id: 'Q18', week: 'W07', type: 'calc',
    source: 'W07 PPT P.85', slideWeek: 'W07', slidePage: 85,
    stemEn: 'Cost Matrix: Given $C(+,+)=-1,\\; C(+,-)=100,\\; C(-,+)=1,\\; C(-,-)=0$, and Confusion Matrix $TP=150,\\; FN=40,\\; FP=60,\\; TN=250$. Compute the **Total Cost** of this classifier.',
    stemZh: '代价矩阵手算：已知 $C(+,+)=-1, C(+,-)=100, C(-,+)=1, C(-,-)=0$，模型混淆矩阵为 $TP=150, FN=40, FP=60, TN=250$。求总代价 Total Cost。',
    answer: 3910, tolerance: 0.5, unit: '',
    explainEn: '$\\text{Total Cost} = 150\\times(-1) + 40\\times 100 + 60\\times 1 + 250\\times 0 = -150 + 4000 + 60 + 0 = 3910$.',
    explainZh: '$150\\times(-1) + 40\\times 100 + 60\\times 1 + 250\\times 0 = 3910$。'
  },
  {
    id: 'Q19', week: 'W07', type: 'mcq',
    source: 'W07 PPT P.60', slideWeek: 'W07', slidePage: 60,
    stemEn: 'Which statement accurately characterizes Support Vector Machines (SVM)?',
    stemZh: '关于支持向量机（SVM）的性质，以下哪项正确？',
    options: [
      'SVM maximizes the margin between classes via a convex optimization problem (guaranteeing a global optimum), depends only on Support Vectors, and handles nonlinear boundaries via the Kernel Trick.',
      'Moving interior training points far away from the margin changes the SVM hyperplane.',
      'SVM objective function has many local minima just like deep neural networks.',
      'SVM does not require feature standardization because dot products are scale-invariant.'
    ],
    correct: 0,
    explainEn: 'SVM decision boundary depends only on support vectors; its quadratic objective is convex (global optimum); the kernel trick computes inner products implicitly in high-dimensional space.',
    explainZh: 'SVM 最大化分类间隔，超平面仅由支持向量决定；目标函数为凸二次规划（全局最优）；通过核技巧处理非线性边界。'
  },

  /* ==================== W08 TIME SERIES I ==================== */
  {
    id: 'Q20', week: 'W08', type: 'calc',
    source: 'W08 PPT Quiz P.26', slideWeek: 'W08', slidePage: 26,
    stemEn: 'Simple Exponential Smoothing (SES): Observed demand at $t=1$ is $Y_1 = 200$ (initialize $L_1 = Y_1 = 200$), and at $t=2$ is $Y_2 = 250$. With $\\alpha = 0.2$, what is the forecast $F_3$ for $t=3$?',
    stemZh: '简单指数平滑手算：已知 $Y_1=200$（初始化 $L_1=Y_1=200$），$Y_2=250$，平滑系数 $\\alpha=0.2$，求第 3 期预测值 $F_3$。',
    answer: 210, tolerance: 0.1, unit: '',
    explainEn: '$F_3 = L_2 = (1 - \\alpha)L_1 + \\alpha Y_2 = 0.8 \\times 200 + 0.2 \\times 250 = 160 + 50 = 210$.',
    explainZh: '$F_3 = L_2 = L_1 + \\alpha(Y_2 - L_1) = 200 + 0.2\\times(250 - 200) = 210$。'
  },
  {
    id: 'Q21', week: 'W08', type: 'mcq',
    source: 'W08 PPT P.37', slideWeek: 'W08', slidePage: 37,
    stemEn: 'Match the time series structure to the appropriate `ETS(Error, Trend, Seasonality)` model:',
    stemZh: '将时间序列结构与对应的 ETS 平滑模型匹配：',
    options: [
      'No trend, no seasonality → SES `ETS(A,N,N)`; Linear trend only → Holt-Linear `ETS(A,A,N)` (or Double MA); Both trend & seasonality → Holt-Winters `ETS(A,A,A)`.',
      'Strong upward trend & seasonality → Simple Moving Average with large window.',
      'Exponential growth percentage → linear regression without log transformation.',
      'Holt-Winters cannot model quarterly or monthly seasonal cycles.'
    ],
    correct: 0,
    explainEn: 'SES = `ETS(A,N,N)`; Holt-Linear = `ETS(A,A,N)`; Damped Holt = `ETS(A,Ad,N)`; Holt-Winters = `ETS(A,A,A)`.',
    explainZh: '无趋势无季节用 SES `ETS(A,N,N)`；仅线性趋势用 Holt-Linear `ETS(A,A,N)`；同时含趋势与季节性用 Holt-Winters `ETS(A,A,A)`。'
  },
  {
    id: 'Q22', week: 'W08', type: 'mcq',
    source: 'W08 PPT P.41', slideWeek: 'W08', slidePage: 41,
    stemEn: 'An analyst fits a linearized exponential trend regression $\\ln(Y_t) = 4.20 + 0.06 t$ on quarterly revenue. How should the slope $b = 0.06$ be interpreted?',
    stemZh: '对季度营收拟合对数线性化趋势方程 $\\ln(Y_t) = 4.20 + 0.06 t$，斜率 $0.06$ 的含义是？',
    options: [
      'Revenue increases by approximately 6% per quarter (constant percentage growth).',
      'Revenue increases by a constant $0.06 million dollars per quarter.',
      'Revenue is stationary white noise with variance 0.06.',
      'Seasonality cycle length is 6 quarters.'
    ],
    correct: 0,
    explainEn: 'Exponential trend $Y_t = c e^{bt} u_t \\implies \\ln(Y_t) = a + bt + e_t$ models constant percentage growth per period; $b = 0.06 \\approx +6\\%$ per quarter.',
    explainZh: '$\\ln(Y_t)=a+bt$ 的斜率 $b$ 表示每期近似恒定的百分比增长率，$b=0.06$ 即每季度约增长 $6\\%$。'
  },

  /* ==================== W09 TIME SERIES II (ARIMA) ==================== */
  {
    id: 'Q23', week: 'W09', type: 'mcq',
    source: 'W09 PPT P.31 · Sample Final Q5(1)', slideWeek: 'W09', slidePage: 31, samplePage: 4,
    stemEn: 'When forecasting 5-year daily Bitcoin prices (`Close_t`, which surged dramatically) with an Autoregressive (AR) model, should you model `(a) Close_t` or `(b) first-differenced D_Close_t = Close_t - Close_{t-1}`?',
    stemZh: '对 5 年内大幅上涨的比特币日收盘价用自回归（AR）建模，应选 `(a) 原始 Close_t` 还是 `(b) 一阶差分 D_Close_t`？',
    options: [
      '(b) `D_Close_t`, because raw Bitcoin prices contain a strong non-stationary trend / random walk, whereas AR models require a stationary series (constant mean & variance), which first-order differencing achieves by removing the trend.',
      '(a) `Close_t`, because differencing introduces non-stationarity and destroys autocorrelation.',
      '(a) `Close_t`, because KPSS test rejects stationarity only on differenced returns.',
      'Neither; AR models only accept categorical binary targets.'
    ],
    correct: 0,
    explainEn: 'AR models assume stationarity (time-invariant mean, variance, autocovariance). Raw `Close_t` is non-stationary; first-order differencing removes the stochastic trend (`d=1`).',
    explainZh: 'AR 模型要求序列平稳（均值与方差不随时间变化）；原始价格含强趋势非平稳，一阶差分可消除趋势实现平稳化。'
  },
  {
    id: 'Q24', week: 'W09', type: 'mcq',
    source: 'W09 PPT P.27 · Tutorial', slideWeek: 'W09', slidePage: 27,
    stemEn: 'In the Box-Jenkins ARIMA pipeline, which diagnostic plots identify the non-seasonal AR order $p$ and MA order $q$, and what is the null hypothesis $H_0$ of the **KPSS** stationarity test?',
    stemZh: 'ARIMA 建模中，分别用什么图确定 AR 阶数 $p$ 和 MA 阶数 $q$？**KPSS 检验**的原假设 $H_0$ 是什么？',
    options: [
      'Use **PACF** to determine AR($p$), **ACF** to determine MA($q$); in KPSS test, $H_0$ is that the series **IS stationary** ($p < 0.05$ rejects stationarity).',
      'Use **ACF** to determine AR($p$), **PACF** to determine MA($q$); in KPSS test, $H_0$ is non-stationary.',
      'Use ROC curve for $p$ and Boxplot for $q$; KPSS tests normality of residuals.',
      'Both $p$ and $q$ equal the seasonal cycle $m=12$.'
    ],
    correct: 0,
    explainEn: 'PACF cuts off at lag $p$ for AR($p$); ACF cuts off at lag $q$ for MA($q$). In KPSS, $H_0$ is that the series is stationary ($p < 0.05$ indicates non-stationarity).',
    explainZh: 'PACF 用于定阶 AR($p$)，ACF 用于定阶 MA($q$)；KPSS 检验的原假设 $H_0$ 为序列平稳（$p < 0.05$ 则拒绝平稳）。'
  },
  {
    id: 'Q25', week: 'W09', type: 'code',
    source: 'W09 PPT P.40 · Sample Final Q5(2)', slideWeek: 'W09', slidePage: 40, samplePage: 4,
    stemEn: 'Fit an `ARIMA(2, 1, 0)` (an AR(2) model with first-order differencing) on `df["Close"]` and generate forecasts for the next **5** trading days:',
    stemZh: '补全代码：对 `df["Close"]` 拟合 `ARIMA(2, 1, 0)` 并预测未来 **5** 个交易日：',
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
    explainZh: '导入 `ARIMA`，阶数参数为 `order=(2, 1, 0)`，向后预测 5 步调用 `.forecast(5)`。'
  },

  /* ==================== W10 DEEP LEARNING ==================== */
  {
    id: 'Q26', week: 'W10', type: 'mcq',
    source: 'W10 PPT P.17', slideWeek: 'W10', slidePage: 17,
    stemEn: 'Why can a single-layer Perceptron NOT solve the **XOR** logical problem, and how do Multi-Layer Feed-Forward Neural Networks overcome this?',
    stemZh: '为什么单层感知机无法解决 **XOR（异或）**问题，多层前馈神经网络如何解决？',
    options: [
      'A single Perceptron only forms a single linear hyperplane, while XOR is not linearly separable; adding hidden layers with nonlinear activation functions (e.g., ReLU/Sigmoid) learns nonlinear feature transformations.',
      'XOR has infinite classes requiring Softmax without hidden layers.',
      'Replacing gradient descent with simple moving average solves XOR in a single linear neuron.',
      'Perceptrons fail on AND and OR gates as well.'
    ],
    correct: 0,
    explainEn: 'Single perceptron = linear decision boundary (solves AND/OR, fails XOR). Hidden layers with nonlinear activations compose nonlinear decision regions.',
    explainZh: '单层感知机只能划分线性边界，而 XOR 线性不可分；引入隐藏层与非线性激活函数后可拟合非线性决策边界。'
  },
  {
    id: 'Q27', week: 'W10', type: 'mcq',
    source: 'W10 PPT P.137', slideWeek: 'W10', slidePage: 137,
    stemEn: 'Which statement about **RNN/LSTM** and **CNN** architectures is accurate?',
    stemZh: '下列关于 **RNN/LSTM** 与 **CNN** 架构的描述正确的是：',
    options: [
      'Vanilla RNN suffers from vanishing gradients / forgetting distant history (addressed by LSTM gates); CNN preserves 2D spatial locality on images, and ONLY its CONV and Fully Connected layers have trainable parameters.',
      'Max Pooling and Flatten layers contain 90% of trainable weights in a CNN.',
      'PCA + SVM outperforms CNN on raw images because flattening pixels preserves 2D local edges.',
      'When normalizing time series for LSTM, mean and std must be computed over the combined train + test dataset.'
    ],
    correct: 0,
    explainEn: 'Normalize time series using training split statistics only (`data[:TRAIN_SPLIT]`). In CNN, only CONV and Fully Connected layers have trainable parameters (ReLU, Pooling, Flatten have 0 parameters).',
    explainZh: 'LSTM 门控缓解普通 RNN 梯度消失；CNN 保留二维空间局部结构，仅卷积层（CONV）与全连接层（FC）含可训练参数（Pooling/ReLU/Flatten 无参数）；归一化统计量仅由训练集计算。'
  },
  {
    id: 'Q28', week: 'W10', type: 'calc',
    source: 'W10 PPT P.55 · Tutorial', slideWeek: 'W10', slidePage: 55,
    stemEn: 'Sequence Window: Weather data is recorded once every **1 hour** (24 observations per day). If you use the past **5 days** of observations as input window to forecast temperature 6 hours ahead, what is `history_size` (number of time steps per window)?',
    stemZh: '序列滑窗手算：气象数据每 **1 小时**采集 1 条（每天 24 条），用过去 **5 天**的数据作为输入窗口，窗口长度 `history_size` 是多少？',
    answer: 120, tolerance: 0.1, unit: 'steps',
    explainEn: '1 observation/hour $\\times$ 24 hours/day $\\times$ 5 days $= 120$ time steps.',
    explainZh: '$5 \\times 24 = 120$ 个时间步。'
  },

  /* ==================== W11 MODEL ASSESSMENT & SELECTION ==================== */
  {
    id: 'Q29', week: 'W11', type: 'calc',
    source: 'W11 PPT P.60 · Sample Final P3(1)', slideWeek: 'W11', slidePage: 60, samplePage: 2,
    stemEn: 'The full decision tree in Sample Final Figure 1 has **$k = 6$ leaf nodes**, makes **0 misclassifications** on the $N_{\\text{train}} = 15$ training instances, and uses a complexity penalty of **$W = 1$ per leaf node**. What is the **pessimistic error rate** (as a decimal)?',
    stemZh: '完整决策树共有 **6 个叶节点**，在 15 条训练样本上训练误判数为 0，每个叶节点惩罚 $W=1$，求**悲观误差率**（小数）。',
    answer: 0.40, tolerance: 0.005, unit: '',
    explainEn: 'Training error $= 0/15 = 0$. Pessimistic error $= (E_{\\text{train}} + W \\times k) / N_{\\text{train}} = (0 + 1 \\times 6) / 15 = 6/15 = 0.40$.',
    explainZh: '$e_{\\text{gen}} = (0 + 1 \\times 6)/15 = 6/15 = 0.40$（注意树中共有 6 个叶节点）。'
  },
  {
    id: 'Q30', week: 'W11', type: 'calc',
    source: 'W11 PPT P.63 · Sample Final P3(2)', slideWeek: 'W11', slidePage: 63, samplePage: 3,
    stemEn: 'Evaluate the same full decision tree on the Validation Set ($N_{\\text{val}} = 15$): `(0,0,0,1): +4`, `(0,0,1,1): +3`, `(0,1,0,0): -1`, `(0,1,1,0): -2`, `(1,0,0,0): +2`, `(1,0,0,1): +3`. How many validation instances are **misclassified** (integer 0–15)?',
    stemZh: '用该完整树预测验证集（共 15 条）：`(0,0,0,1): +4`，`(0,0,1,1): +3`，`(0,1,0,0): -1`，`(0,1,1,0): -2`，`(1,0,0,0): +2`，`(1,0,0,1): +3`。共**误判多少条样本**？',
    answer: 7, tolerance: 0.1, unit: 'records',
    explainEn: '`(0,0,0,1)` goes A=0→B=0→C=0→D=1 ⇒ `-` (4 `+` wrong); `(0,0,1,1)` goes A=0→B=0→C=1 ⇒ `-` (3 `+` wrong); remaining 4 groups are classified correctly. Total errors $= 4 + 3 = 7$ ($7/15 \\approx 46.67\\%$).',
    explainZh: '前两组 `(0,0,0,1)`（判 `-`，错 4 条）与 `(0,0,1,1)`（判 `-`，错 3 条）预测错误，其余全对，共误判 $4+3=7$ 条（验证误差率 $7/15 \\approx 46.67\\%$）。'
  },
  {
    id: 'Q31', week: 'W11', type: 'mcq',
    source: 'W11 PPT P.33 · Sample Final Q5(3)', slideWeek: 'W11', slidePage: 33, samplePage: 4,
    stemEn: 'Why is standard random K-Fold Cross-Validation INVALID for evaluating time-series forecasting, and how does **Rolling Forecasting** address it?',
    stemZh: '为什么随机 K 折交叉验证不能用于时间序列预测评估，**Rolling Forecasting（滚动预测）**如何解决？',
    options: [
      'Random K-Fold uses future observations to train models predicting past folds (temporal data leakage); Rolling Forecasting strictly trains on historical window $[1..t]$ to forecast future $t+1$, rolling the origin forward chronologically.',
      'Random K-Fold cannot compute RMSE or MAE.',
      'Rolling Forecasting shuffles dates randomly at every iteration to balance seasonality.',
      'K-Fold only works when K exceeds sample size N.'
    ],
    correct: 0,
    explainEn: 'Random K-Fold leaks future observations into training when predicting earlier timestamps; rolling origin preserves chronological order at every evaluation step.',
    explainZh: '随机 K-Fold 会引入未来数据预测过去（时间泄露）；滚动预测仅用 $\\le t$ 的历史窗口预测 $t+1$，并按时间顺序向前滚动。'
  },
  {
    id: 'Q32', week: 'W11', type: 'code',
    source: 'W11 PPT P.43 · Tutorial', slideWeek: 'W11', slidePage: 43,
    stemEn: 'Use `GridSearchCV` with 5-fold cross-validation to tune `C` and `gamma` for an `SVC` model:',
    stemZh: '补全代码：使用 5 折 `GridSearchCV` 搜索 `SVC` 的最优 `C` 与 `gamma`：',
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
    explainEn: '`GridSearchCV(estimator, param_grid, cv=5)` runs cross-validated grid search; best hyperparameters are stored in `grid.best_params_`.',
    explainZh: '导入 `GridSearchCV`，传入模型与参数字典 `param_grid`，折数参数为 `cv=5`。'
  }
];
