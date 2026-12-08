/* ==========================================================================
   05 · 真题 (OFFICIAL SAMPLE FINAL + FULL 100-PT MOCK PAPER A + PARTIAL-CREDIT STRATEGY)
   Explicitly labeled as application cases ("万变") built from Part 1 Atoms ("其宗").
   ========================================================================== */

window.EXAMS_DATA = {
  sample: {
    badge: 'OFFICIAL SAMPLE FINAL · 应用示范（切勿死押题号，重在组合积木）',
    intro: '源自官方 `Sample Final.docx`（Week 10/11 发布）。包含三大典型母题：<b>描述性统计与数据清洗（20 pts）</b>、<b>决策树误差手算与剪枝+代码（20 pts）</b>、<b>时间序列平稳性+ARIMA预测+滚动评估设计（20 pts）</b>。可在下方草稿框先自行作答，再点「核对满分标准答案」。',
    problems: [
      {
        id: 'SF-Q1',
        num: 'Question 1',
        title: 'Telecom Customer Churn — Descriptive Analytics & Data Quality',
        pts: '20 pts',
        samplePages: [{ label: '原卷 P.1', page: 1 }],
        contextEn: 'A telecommunication company collected customer churn data (`Q1.xlsx`) with variables: `Name`, `Gender`, `Age`, `Payment Method`, `Churn` (churn status), and `LastTransaction` (amount paid for last transaction). Keep two decimal places.',
        contextZh: '某电信公司收集客户流失数据 `Q1.xlsx`，含字段 `Name, Gender, Age, Payment Method, Churn, LastTransaction`（保留两位小数）。',
        subs: [
          {
            id: 'sf1_1',
            qEn: '(1) [4 pts] How to count total records (rows) with missing value in `"Churn"`? Provide TWO methods to process missing values and state when each is appropriate.',
            qZh: '(1) [4分] 如何统计 `"Churn"` 列的缺失记录总行数？请给出两种处理缺失值的方法及适用场景。',
            rubric: `<b>满分采分点（代码 + 2种方法）：</b><br/>
1. <b>统计缺失行数代码</b>：<code>df = pd.read_excel('Q1.xlsx'); print(df['Churn'].isna().sum())</code><br/>
2. <b>Method 1 — Deletion (删除法 / Listwise Deletion)</b>：<code>df.dropna(subset=['Churn'])</code>。当缺失比例很小，或缺失恰发生在监督学习的目标标签 <code>Churn</code> 上（无真实标签不宜盲目插补）时最合适。<br/>
3. <b>Method 2 — Imputation (插补法)</b>：类别型变量用众数填充（<code>df['Churn'].fillna(df['Churn'].mode()[0])</code> 或 <code>SimpleImputer(strategy='most_frequent')</code>）；数值型变量用均值/中位数填充或基于近邻的 <code>KNNImputer</code>。`
          },
          {
            id: 'sf1_2',
            qEn: '(2) [3 pts + Extended Sub-tasks] Among all customers, how to compute the Interquartile Range (IQR) of `LastTransaction` (keep 2 decimal places), and how to compare `LastTransaction` across `Churn` / `Payment Method` groups?',
            qZh: '(2) [3分+延伸] 如何计算全体客户 `LastTransaction` 的四分位距 IQR（保留两位小数），以及按流失状态/支付方式分组对比？',
            rubric: `<b>满分代码模板（可直接套任意 Excel/CSV 描述统计大题）：</b>
<pre class="atom-code-wrap">import pandas as pd
df = pd.read_excel('Q1.xlsx')

# 1. Interquartile Range (IQR = Q3 - Q1)
q1 = df['LastTransaction'].quantile(0.25)
q3 = df['LastTransaction'].quantile(0.75)
iqr = q3 - q1
print(f"Q1 = {q1:.2f}, Q3 = {q3:.2f}, IQR = {iqr:.2f}")

# 2. Common extension sub-questions (Group mean / proportion / outlier count)
print(df.groupby('Churn')['LastTransaction'].agg(['count', 'mean', 'median', 'std']).round(2))
print(df['Payment Method'].value_counts(normalize=True).round(4))
outliers = df[(df['LastTransaction'] &lt; q1 - 1.5*iqr) | (df['LastTransaction'] &gt; q3 + 1.5*iqr)]
print("Outlier rows:", len(outliers))</pre>`
          }
        ]
      },

      {
        id: 'SF-P3',
        num: 'Problem 3',
        title: 'Decision Tree — Pessimistic Error, Pruning Complexity & Sklearn Code',
        pts: '20 pts',
        samplePages: [{ label: '原卷题干 P.2', page: 2 }, { label: '图1·表1·表2 P.3', page: 3 }],
        contextEn: 'Tree structure (Figure 1): Root `A` → if `A=0` go Left `B` (`B=1` → `-`; `B=0` → `C`: `C=1` → `-`, `C=0` → `D`: `D=0` → `+`, `D=1` → `-`); if `A=1` go Right `B` (`B=0` → `+`, `B=1` → `-`). Total **6 leaf nodes**, **5 levels**.<br/>• <b>Table 1 Training Set ($N=15$)</b>: `(0,0,0,0): +4,-0` | `(0,0,0,1): +0,-1` | `(0,0,1,0): +0,-1` | `(0,1,0,1): +0,-1` | `(1,0,1,0): +3,-0` | `(1,1,0,1): +0,-5`.<br/>• <b>Table 2 Validation Set ($N=15$)</b>: `(0,0,0,1): +4,-0` | `(0,0,1,1): +3,-0` | `(0,1,0,0): +0,-1` | `(0,1,1,0): +0,-2` | `(1,0,0,0): +2,-0` | `(1,0,0,1): +3,-0`.',
        contextZh: '完整树共 5 层、<b>6 个叶节点</b>，训练集 15 条，验证集 15 条。',
        subs: [
          {
            id: 'sf3_1',
            qEn: '(1) [2 pts] Estimate the error rate of the tree using BOTH training error and pessimistic error (penalty value $W = 1$ per leaf node).',
            qZh: '(1) [2分] 计算该完整树的训练误差率与悲观误差率（每个叶节点复杂度惩罚 $W=1$）。',
            rubric: `<b>逐步手算（严防数错叶节点个数！）：</b><br/>
• 逐行核对训练集（$N_{\\text{train}} = 4+1+1+1+3+5 = 15$）：6 行全部被完整树精确分对 $\\implies E_{\\text{train}} = 0$。<br/>
• <b>Training Error Rate</b> $= 0 / 15 = \\mathbf{0.00}$ ($0\\%$).<br/>
• 叶节点总数 $k = 6$（Level 3 有 3 个叶，Level 4 有 1 个叶，Level 5 有 2 个叶）。<br/>
• <b>Pessimistic Error Rate</b> $= \\dfrac{E_{\\text{train}} + W \\times k}{N_{\\text{train}}} = \\dfrac{0 + 1 \\times 6}{15} = \\dfrac{6}{15} = \\mathbf{0.40}$ ($40.00\\%$).`
          },
          {
            id: 'sf3_2',
            qEn: '(2) [2 pts] Compute the validation error of the full tree using Table 2.',
            qZh: '(2) [2分] 使用表 2 计算该完整树的验证集误差率。',
            rubric: `<b>逐行走树核对验证集（$N_{\\text{val}} = 4+3+1+2+2+3 = 15$）：</b><br/>
1. <code>(0,0,0,1)</code> [+4]: $A=0 \\to B=0 \\to C=0 \\to D=1 \\implies$ 预测 <code>-</code>（<b>错 4 条</b>）<br/>
2. <code>(0,0,1,1)</code> [+3]: $A=0 \\to B=0 \\to C=1 \\implies$ 预测 <code>-</code>（<b>错 3 条</b>）<br/>
3. <code>(0,1,0,0)</code> [-1] &amp; <code>(0,1,1,0)</code> [-2]: $A=0 \\to B=1 \\implies$ 预测 <code>-</code>（全对，错 0）<br/>
4. <code>(1,0,0,0)</code> [+2] &amp; <code>(1,0,0,1)</code> [+3]: $A=1 \\to B=0 \\implies$ 预测 <code>+</code>（全对，错 0）<br/>
• <b>Validation Error Rate</b> $= (4 + 3) / 15 = \\mathbf{7 / 15 \\approx 0.4667}$ ($46.67\\%$).`
          },
          {
            id: 'sf3_3',
            qEn: '(3) [8 pts] Comment on the behavior of training and validation set errors with respect to model complexity by evaluating the pruned tree models.',
            qZh: '(3) [8分] 通过逐层评估剪枝后的树模型，评述训练误差与验证误差随模型复杂度的变化规律。',
            rubric: `<b>8分满分结构（先列剪枝数值表 4分 + 复杂度规律评述 4分）：</b><br/>
<b>① 自底向上剪枝对比表（按训练集多数类替换子树）：</b>
<table class="spec-table">
  <thead><tr><th>Model</th><th>Leaves $k$</th><th>Train Error</th><th>Pessimistic ($W=1$)</th><th>Validation Error</th></tr></thead>
  <tbody>
    <tr><td>Full Tree (Level 5)</td><td>6</td><td>0/15 (0.00%)</td><td>6/15 (40.0%)</td><td>7/15 (46.67%) — Overfitting</td></tr>
    <tr><td>Prune D → Leaf <code>+</code> (+:4, -:1)</td><td>5</td><td>1/15 (6.67%)</td><td>6/15 (40.0%)</td><td>3/15 (20.00%)</td></tr>
    <tr><td><b>Prune C → Leaf <code>+</code> (+:4, -:2) [Optimal]</b></td><td><b>4</b></td><td><b>2/15 (13.33%)</b></td><td><b>6/15 (40.0%)</b></td><td><b>0/15 (0.00%) — Best!</b></td></tr>
    <tr><td>Prune Left-B → Leaf <code>+</code> (+:4, -:3)</td><td>3</td><td>3/15 (20.00%)</td><td>6/15 (40.0%)</td><td>3/15 (20.00%) — Underfitting</td></tr>
  </tbody>
</table>
<b>② 规律评述英文直套句：</b><br/>
• <i>Training Error vs. Complexity</i>: As model complexity (tree depth / number of leaf nodes $k$) increases from 3 to 6, training error <b>decreases monotonically</b> (from $3/15$ down to $0/15$) because deeper splits memorize tiny training subsets.<br/>
• <i>Validation Error vs. Complexity (U-shaped Trade-off)</i>: Validation error follows a <b>U-shaped curve</b>: when too simple ($k=3$), validation error is $3/15$ (<b>underfitting / high bias</b>); at moderate complexity ($k=4$, testing only attribute $B$), validation error reaches its minimum $0/15$; as splits on noisy attributes $C$ and $D$ are added ($k=5, 6$), validation error surges to $7/15$ (<b>overfitting / high variance</b>). Post-pruning effectively prevents overfitting and improves generalization.`
          },
          {
            id: 'sf3_4',
            qEn: '(4) [8 pts] Which library can be used for implementing a decision tree model? Write down the code for model importing and model setting for a decision tree of maximum 8 layers.',
            qZh: '(4) [8分] 哪个 Python 库可实现决策树？写出导入模型并设置最大 8 层深度的代码。',
            rubric: `<b>8分满分答案（一行库名 + 两行代码）：</b><br/>
• <b>Library</b>: <code>scikit-learn</code> (<code>sklearn</code>)<br/>
<pre class="atom-code-wrap">from sklearn.tree import DecisionTreeClassifier

# Set maximum depth of 8 layers
dt_model = DecisionTreeClassifier(max_depth=8, random_state=42)</pre>`
          }
        ]
      },

      {
        id: 'SF-Q5',
        num: 'Question 5',
        title: 'Bitcoin Price Forecasting — Stationarity, Autoregression & Rolling Evaluation Design',
        pts: '20 pts',
        samplePages: [{ label: '原卷 P.4', page: 4 }],
        contextEn: 'Dataset `Q5BTC-USD.csv` (referred to as `Q4 BTC-USD.csv` in prompt) contains 1,827 daily Bitcoin close prices from `30/04/2013` ($116.38) to `30/04/2018` ($9077.28) in column `"Close"`.',
        contextZh: '数据集 `Q5BTC-USD.csv` 包含 2013-04-30 至 2018-04-30 共 1827 天比特币收盘价 `Close`（末日收盘 9077.28）。',
        subs: [
          {
            id: 'sf5_1',
            qEn: '(1) [5 pts] For autoregressive forecasting, which works better: `(a) original Close_t` or `(b) first-order differenced D_Close_t = Close_t - Close_{t-1}`? Why?',
            qZh: '(1) [5分] 用自回归模型预测时，选 `(a) 原始收盘价 Close_t` 还是 `(b) 一阶差分 D_Close_t` 更好？为什么？',
            rubric: `<b>5分满分答案：</b><br/>
• <b>Choice</b>: <b>(b) The first-order differenced variable $D\\_\\text{Close}_t = \\text{Close}_t - \\text{Close}_{t-1}$</b> works better.<br/>
• <b>Reason (3 keywords)</b>: (1) Autoregressive (AR / ARMA) models require the time series to be <b>stationary</b> (constant mean, constant variance, and time-invariant autocorrelation); (2) Raw Bitcoin prices $\\text{Close}_t$ increased dramatically over 5 years, exhibiting a strong stochastic trend / random-walk behavior (<b>non-stationary</b>), which causes spurious regression and poor forecasts; (3) First-order differencing <b>de-trends</b> the series into daily price changes, achieving approximate stationarity (verifiable via ACF decay and KPSS test).`
          },
          {
            id: 'sf5_2',
            qEn: '(2) [5 pts] Use an autoregressive method to forecast Bitcoin Prices for the next 5 trading days (May 1 – May 5, 2018, keep 2 decimal places). Provide the Python code and forecasted table.',
            qZh: '(2) [5分] 使用自回归方法预测未来 5 个交易日（2018年5月1日–5日，保留两位小数），写出代码与结果。',
            rubric: `<b>满分代码（基于真实 <code>Q5BTC-USD.csv</code> 实测输出）：</b>
<pre class="atom-code-wrap">import pandas as pd
from statsmodels.tsa.arima.model import ARIMA

btc = pd.read_csv('Q5BTC-USD.csv')
# ARIMA(p, 1, 0) fits an AR(p) model on 1st-differenced Close and automatically integrates back to price level!
model = ARIMA(btc['Close'], order=(2, 1, 0))   # AR(2) on D_Close (PACF cuts off after lag 2)
model_fit = model.fit()
fc = model_fit.forecast(steps=5).round(2)

dates = ['May 1, 2018', 'May 2, 2018', 'May 3, 2018', 'May 4, 2018', 'May 5, 2018']
res = pd.DataFrame({'Trading date': dates, 'Forecast': fc.values})
print(res)</pre>
<b>真实数据集运行结果参考（不同合理阶数 $p$ 均给满分）：</b><br/>
• <code>ARIMA(1,1,0)</code> [AR(1) on diff]: May 1 = <b>9065.96</b>, May 2 = <b>9065.21</b>, May 3 = <b>9065.16</b>, May 4 = <b>9065.15</b>, May 5 = <b>9065.15</b><br/>
• <code>ARIMA(2,1,0)</code> [AR(2) on diff]: May 1 = <b>9069.39</b>, May 2 = <b>9072.84</b>, May 3 = <b>9073.25</b>, May 4 = <b>9073.20</b>, May 5 = <b>9073.19</b><br/>
• <code>ARIMA(5,1,0)</code> [AR(5) on diff]: May 1 = <b>8983.15</b>, May 2 = <b>9032.95</b>, May 3 = <b>9058.41</b>, May 4 = <b>9049.18</b>, May 5 = <b>9031.83</b>`
          },
          {
            id: 'sf5_3',
            qEn: '(3) [10 pts · Method Design, NO coding] Design a rolling-forecasting evaluation method to evaluate "next-day" prediction performance. Illustrate: (i) validation dataset, (ii) evaluation metrics & calculation, and (iii) model comparison.',
            qZh: '(3) [10分 · 纯方法设计无需代码] 设计一个滚动预测（Rolling-Forecasting）评估方案来评测“下一日”预测表现，需清晰阐述：验证集构造、评估指标与计算公式、模型对比机制。',
            rubric: `<b>10分三段式标准满分答卷（考场直接按此三点分段作答）：</b><br/>
<b>1. Chronological Validation Dataset &amp; Rolling Mechanism (4 pts):</b><br/>
• Preserve strict temporal order (never shuffle!). Split the $N$ daily records chronologically at index $T_0$ (e.g., first 80% $[1 \\dots T_0]$ as initial training history, and the final $M = N - T_0$ trading days $[T_0+1 \\dots T_0+M]$ as the rolling validation set).<br/>
• At step $j = 1, 2, \\dots, M$: fit/update the model using ONLY historical observations up to day $T_0+j-1$ (either <i>expanding window</i> $[1 \\dots T_0+j-1]$ or fixed-length <i>sliding window</i> $[T_0+j-W \\dots T_0+j-1]$), generate a <b>1-step-ahead ("next-day") forecast</b> $\\hat{y}_{T_0+j}$, record error $e_j = y_{T_0+j} - \\hat{y}_{T_0+j}$, then reveal actual $y_{T_0+j}$ and roll the origin forward by 1 day.<br/><br/>
<b>2. Evaluation Metrics &amp; Calculation Formulas (3 pts):</b><br/>
• Aggregate the $M$ next-day out-of-sample forecast errors $\\{e_1, \\dots, e_M\\}$ using:<br/>
  $\\displaystyle \\text{RMSE} = \\sqrt{\\frac{1}{M}\\sum_{j=1}^{M} (y_{T_0+j} - \\hat{y}_{T_0+j})^2}, \\qquad \\text{MAE} = \\frac{1}{M}\\sum_{j=1}^{M} |y_{T_0+j} - \\hat{y}_{T_0+j}|, \\qquad \\text{MAPE} = \\frac{100\\%}{M}\\sum_{j=1}^{M}\\left|\\frac{y_{T_0+j}-\\hat{y}_{T_0+j}}{y_{T_0+j}}\\right|$<br/><br/>
<b>3. Model Comparison &amp; Selection (3 pts):</b><br/>
• Run all candidate models (e.g., Naive Random Walk baseline $\\hat{y}_{t+1}=y_t$, $\\text{ARIMA}(1,1,0)$, $\\text{ARIMA}(2,1,1)$, Holt-Linear ETS, and LSTM) across the <b>exact same rolling validation window $[T_0+1 \\dots T_0+M]$</b>.<br/>
• Select the model achieving the lowest rolling RMSE / MAE (and smallest error variance across volatile sub-periods) for live next-day deployment.`
          }
        ]
      }
    ]
  },

  mockA: {
    badge: 'FULL 100-POINT MOCK EXAM A · 覆盖 Sample 未出到的其余五大核心板块',
    intro: '严格遵守反押题原则：官方 Sample 只展示了 W03/W07/W09/W11 的冰山一角，本模拟卷专门补齐 <b>W02 多元回归与 Ridge 正则</b>、<b>W04 Gini/信息增益与 Filter/Wrapper/PCA</b>、<b>W05 四大聚类选型</b>、<b>W07 不平衡欺诈检测与代价矩阵</b>、<b>W10 CNN/LSTM 架构与 A/B 测试</b> 五块高危拼图（共 5 大题 100 分）。',
    problems: [
      {
        id: 'MA-Q1',
        num: 'Mock Q1',
        title: 'Airbnb Pricing — Multiple Regression, Dummy Interpretation & Ridge Penalty',
        pts: '20 pts',
        contextEn: 'An e-commerce platform predicts `log_price` of short-term rentals using `accommodates`, `bedrooms`, `review_scores_rating`, and categorical `room_type` (`Entire home`, `Private room`, `Shared room`).',
        contextZh: '短租平台使用容纳人数、卧室数、评分及房型类别变量预测 `log_price`。',
        subs: [
          {
            id: 'ma1_1',
            qEn: '(1) [6 pts] Classify the attribute types of `room_type`, `review_scores_rating`, and `bedrooms`. Explain how `room_type` enters a linear regression model and how to interpret its coefficients.',
            qZh: '(1) [6分] 指出 `room_type`、`review_scores_rating`、`bedrooms` 的属性类型；说明 `room_type` 如何进入线性回归模型及系数含义。',
            rubric: `• <code>room_type</code>: <b>Nominal</b> (discrete); <code>review_scores_rating</code>: <b>Interval</b>; <code>bedrooms</code>: <b>Ratio</b> (discrete count).<br/>
• Encode 3 categories into $3-1=2$ binary dummy variables (e.g., omit <code>Shared room</code> as baseline). Each dummy slope $\\beta_j$ represents the expected difference in <code>log_price</code> compared to <code>Shared room</code>, holding all other attributes constant.`
          },
          {
            id: 'ma1_2',
            qEn: '(2) [8 pts] When polynomial interaction terms are added, training MAE drops to 0.08 while validation MAE jumps to 0.95. Diagnose the issue, write the Ridge objective formula, and write Python code to compare `alpha` in `[0.001, 0.01, 0.1]`.',
            qZh: '(2) [8分] 加入高阶交叉项后训练 MAE=0.08 而验证 MAE=0.95，诊断问题，写出 Ridge 目标函数并写出遍历 `[0.001, 0.01, 0.1]` 择优的代码。',
            rubric: `• <b>Diagnosis</b>: Severe <b>overfitting</b> (model memorizes training noise due to excessive complexity).<br/>
• <b>Ridge Objective</b>: $\\min_{\\beta, b} \\sum_{i=1}^n (y_i - (\\beta^T x_i + b))^2 + \\alpha \\sum_{j=1}^p \\beta_j^2$.<br/>
<pre class="atom-code-wrap">from sklearn.linear_model import Ridge
from sklearn.metrics import mean_absolute_error

for a in [0.001, 0.01, 0.1]:
    m = Ridge(alpha=a).fit(X_train, y_train)
    val_mae = mean_absolute_error(y_val, m.predict(X_val))
    print(f"alpha={a}: Val MAE={val_mae:.4f}")</pre>`
          },
          {
            id: 'ma1_3',
            qEn: '(3) [6 pts] If 30 noisy irrelevant features exist and we want automatic sparse feature elimination inside linear modeling, should we switch from Ridge to Lasso? Why?',
            qZh: '(3) [6分] 若存在 30 个无关噪声特征且希望在回归中自动剔除它们，应从 Ridge 换为 Lasso 吗？为什么？',
            rubric: `• <b>Yes, switch to Lasso (L1 regularization)</b>. Lasso penalizes $\\alpha \\sum |\\beta_j|$, whose L1 geometry forces coefficients of irrelevant features to <b>exact zero</b>, performing built-in feature selection (whereas Ridge L2 only shrinks them near zero).`
          }
        ]
      },

      {
        id: 'MA-Q2',
        num: 'Mock Q2',
        title: 'Feature Engineering — Split Gini Hand-Calc, Filter vs Wrapper & PCA',
        pts: '20 pts',
        contextEn: 'A loan approval node has 20 records (`10 Approved`, `10 Rejected`). Attribute `Has_Job` splits it into Left (`Has_Job=Yes`: `9 Approved, 3 Rejected`, $n_1=12$) and Right (`Has_Job=No`: `1 Approved, 7 Rejected`, $n_2=8$).',
        contextZh: '贷款审批父节点共 20 条记录（10 批 10 拒），按 `Has_Job` 切分为左子节点（9 批 3 拒，12 条）与右子节点（1 批 7 拒，8 条）。',
        subs: [
          {
            id: 'ma2_1',
            qEn: '(1) [8 pts] Compute the parent Gini index, each child’s Gini index, and the weighted `Gini_split` after splitting.',
            qZh: '(1) [8分] 手算父节点 Gini、左右子节点 Gini 及分裂后的加权 `Gini_split`。',
            rubric: `• $\\text{Gini}(\\text{parent}) = 1 - (10/20)^2 - (10/20)^2 = \\mathbf{0.5000}$.<br/>
• $\\text{Gini}(\\text{Left}) = 1 - (9/12)^2 - (3/12)^2 = 1 - 0.5625 - 0.0625 = \\mathbf{0.3750}$.<br/>
• $\\text{Gini}(\\text{Right}) = 1 - (1/8)^2 - (7/8)^2 = 1 - 1/64 - 49/64 = 14/64 = \\mathbf{0.21875}$.<br/>
• $\\text{Gini}_{\\text{split}} = \\frac{12}{20}(0.3750) + \\frac{8}{20}(0.21875) = 0.2250 + 0.0875 = \\mathbf{0.3125}$ (big impurity drop from 0.50!).`
          },
          {
            id: 'ma2_2',
            qEn: '(2) [6 pts] Contrast Filter (`SelectKBest`) vs Wrapper (`SequentialFeatureSelector` / `RFE`) feature selection, and contrast both against `PCA`.',
            qZh: '(2) [6分] 对比 Filter 与 Wrapper 特征选择，并说明它们与 PCA 降维的核心差异。',
            rubric: `• <b>Filter</b> scores features via model-independent data statistics ($\\chi^2$, $F$-test) — fast, low cost. <b>Wrapper</b> wraps a specific ML estimator and searches subsets greedily via CV accuracy — higher accuracy, high compute cost.<br/>
• Both select a <b>discrete subset</b> of original interpretable columns; <b>PCA</b> transforms <b>all</b> original columns into orthogonal linear combinations ordered by captured variance.`
          },
          {
            id: 'ma2_3',
            qEn: '(3) [6 pts] Write Python code to standardize `X_train` and reduce it to 3 principal components using `PCA`.',
            qZh: '(3) [6分] 写出将 `X_train` 标准化并用 `PCA` 降至 3 个主成分的代码。',
            rubric: `<pre class="atom-code-wrap">from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA

X_scaled = StandardScaler().fit_transform(X_train)
pca = PCA(n_components=3)
Z_train = pca.fit_transform(X_scaled)
print(pca.explained_variance_ratio_)</pre>`
          }
        ]
      },

      {
        id: 'MA-Q3',
        num: 'Mock Q3',
        title: 'Clustering Diagnostics & Unsupervised-to-Supervised Design',
        pts: '20 pts',
        contextEn: 'A retail chain wants to segment 50,000 loyalty-card shoppers using `(Annual_Spend_HKD, Visit_Count, Avg_Basket_Items, Geo_Lat, Geo_Lon)` containing background outlier tourists and curved coastal strips.',
        contextZh: '某连锁零售商拟对含离群游客与沿海岸线弯曲分布的 5 万名会员做聚类分群。',
        subs: [
          {
            id: 'ma3_1',
            qEn: '(1) [8 pts] Why will raw Euclidean K-Means fail badly here (list at least 3 reasons)? Compare `BisectingKMeans`, `AgglomerativeClustering (Single vs Ward)`, and `DBSCAN` for this data.',
            qZh: '(1) [8分] 为什么直接跑原始欧氏距离 K-Means 会惨败（至少 3 条原因）？对比二分 K-Means、层次聚类与 DBSCAN。',
            rubric: `• <b>Why raw K-Means fails</b>: (1) Unscaled <code>Annual_Spend_HKD</code> dominates Euclidean distance; (2) Tourist <b>outliers</b> pull centroids severely; (3) Curved coastal strips are <b>non-globular</b>; (4) Random initial centroids cause suboptimal local minima.<br/>
• <b>Comparison</b>: After <code>StandardScaler</code>, <b>DBSCAN</b> is best for curved non-globular strips + automatic outlier rejection (<code>label == -1</code>); Hierarchical <b>Single link</b> captures curved shapes (though O(N²) memory struggles at 50k), while <b>Ward / BisectingKMeans</b> suit spherical spend segments after noise removal.`
          },
          {
            id: 'ma3_2',
            qEn: '(2) [6 pts] Define Cluster Cohesion (SSE) and Cluster Separation (SSB), and write Python code to run `DBSCAN` and count noise records.',
            qZh: '(2) [6分] 定义簇内凝聚度 Cohesion (SSE) 与簇间分离度 Separation，并写出运行 `DBSCAN` 统计噪声数的代码。',
            rubric: `• <b>Cohesion (SSE)</b> $= \\sum_{i=1}^K \\sum_{x\\in C_i}\\|x - m_i\\|^2$ (within-cluster closeness, smaller is tighter). <b>Separation (SSB)</b> $= \\sum_{i=1}^K |C_i|\\,\\|m - m_i\\|^2$ (between-cluster distinctness, larger is better).<br/>
<pre class="atom-code-wrap">from sklearn.preprocessing import StandardScaler
from sklearn.cluster import DBSCAN

X_s = StandardScaler().fit_transform(X)
db = DBSCAN(eps=0.5, min_samples=10).fit(X_s)
print("Noise points:", (db.labels_ == -1).sum())</pre>`
          },
          {
            id: 'ma3_3',
            qEn: '(3) [6 pts] Following Lecture 11 Slide 83–84, explain how to combine Unsupervised Clustering, Supervised Learning, and A/B Testing into an end-to-end coupon targeting solution.',
            qZh: '(3) [6分] 结合第 11 周末页思想，说明如何将“无监督聚类 + 有监督预测 + A/B 测试”串联成完整精准发券方案。',
            rubric: `1. <b>Unsupervised Segmentation</b>: Cluster customers into homogeneous behavioral tiers (e.g., high-value loyalists, price-sensitive churn risks).<br/>
2. <b>Segment-Specific Supervised Modeling</b>: Within each cluster, train a supervised classifier/regressor (e.g., Random Forest churn or spend uplift model) tailored to that segment.<br/>
3. <b>Randomized A/B Testing</b>: Define conversion/net-margin KPI, randomize target customers into Control (old rule) vs Treatment (model-driven coupon), run T-test/DID for statistical significance, and deploy if KPI lift is significant.`
          }
        ]
      },

      {
        id: 'MA-Q4',
        num: 'Mock Q4',
        title: 'Credit Card Fraud — Imbalance, Cost-Sensitive Rule & Ensemble Classifiers',
        pts: '20 pts',
        contextEn: 'In `creditcard-reduced.csv`, only 0.4% of transactions are fraudulent (`+`). Cost Matrix: $C(+,+) = 0$ (blocked fraud), $C(+,-) = 500$ (missed fraud loss), $C(-,+) = 10$ (manual verification cost), $C(-,-) = 0$.',
        contextZh: '信用卡数据中仅 0.4% 为欺诈（`+`）。代价矩阵：拦截欺诈 0，漏报欺诈损失 500，误报正常人工核验成本 10，正常放行 0。',
        subs: [
          {
            id: 'ma4_1',
            qEn: '(1) [6 pts] Why is Classification Accuracy misleading here? Which confusion-matrix cell and metric does a bank risk manager prioritize, and why is ROC-AUC suitable?',
            qZh: '(1) [6分] 为什么准确率在这里具有欺骗性？风控经理最关注混淆矩阵哪一格及哪个指标？为什么 ROC-AUC 适用？',
            rubric: `• A naive model predicting all transactions as normal achieves <b>99.6% Accuracy</b> while catching <b>0 frauds</b>!<br/>
• Bank manager cares most about minimizing <b>FN (False Negatives — missed frauds)</b>, prioritizing <b>Recall (TPR $= TP/(TP+FN)$)</b>, Precision-Recall / F1, and Total Cost.<br/>
• <b>ROC-AUC</b> plots TPR vs FPR and is <b>independent of class distribution</b>, making it robust for evaluating rare-event classifiers.`
          },
          {
            id: 'ma4_2',
            qEn: '(2) [6 pts] A Random Forest outputs fraud probability $p(+|x) = 0.05$ for transaction $x$. Under standard 0.5 threshold it would be approved as normal (`-`). Compute expected `Cost(+)` and `Cost(-)` and state the optimal cost-sensitive decision!',
            qZh: '(2) [6分] 某笔交易模型预测欺诈概率 $p(+|x)=0.05$（按默认 0.5 会放行）。手算期望代价 `Cost(+)` 与 `Cost(-)` 并给出最优决策！',
            rubric: `• $\\text{Cost}(+) = p(+|x)C(+,+) + p(-|x)C(-,+) = 0.05(0) + 0.95(10) = \\mathbf{9.50}$.<br/>
• $\\text{Cost}(-) = p(+|x)C(+,-) + p(-|x)C(-,-) = 0.05(500) + 0.95(0) = \\mathbf{25.00}$.<br/>
• Since $\\text{Cost}(+) = 9.50 < \\text{Cost}(-) = 25.00$, <b>classify $x$ as `+` (Fraud / Flag for review)</b>! (Theoretical threshold $p^* = 10/(10+500) \\approx 1.96\\%$).`
          },
          {
            id: 'ma4_3',
            qEn: '(3) [8 pts] Write Python code to train a class-weighted `RandomForestClassifier` and an `AdaBoostClassifier`, and briefly state three ways to handle class imbalance.',
            qZh: '(3) [8分] 写出训练带类别权重的随机森林与 AdaBoost 的代码，并简述三种处理类别不平衡的方法。',
            rubric: `• <b>Three Imbalance Remedies</b>: (1) Cost-sensitive learning (<code>class_weight='balanced'</code> or custom cost threshold); (2) Sampling-based methods (Under-sampling majority, Over-sampling / SMOTE minority, or hybrid); (3) Rule/metric adaptation (RIPPER class-ordered rules, optimizing F1 / Recall / PR-AUC).<br/>
<pre class="atom-code-wrap">from sklearn.ensemble import RandomForestClassifier, AdaBoostClassifier
from sklearn.metrics import classification_report

rf = RandomForestClassifier(n_estimators=100, class_weight='balanced', random_state=42).fit(X_train, y_train)
ada = AdaBoostClassifier(n_estimators=50, random_state=42).fit(X_train, y_train)
print(classification_report(y_test, rf.predict(X_test)))</pre>`
          }
        ]
      },

      {
        id: 'MA-Q5',
        num: 'Mock Q5',
        title: 'Seasonal Time Series & Deep Learning Architecture (SARIMA / ETS / LSTM / CNN)',
        pts: '20 pts',
        contextEn: 'Part A: Monthly heater demand (`heater.csv`, cycle $m=12$) exhibits growing seasonal amplitude and an upward trend. Part B: Deep Learning for sequence & product defect image inspection.',
        contextZh: 'Part A：月度取暖器销量具有随时间放大的季节振幅与上升趋势；Part B：序列 LSTM 与产品缺陷图像 CNN。',
        subs: [
          {
            id: 'ma5_1',
            qEn: '(1) [8 pts] Describe the 3-step transformation pipeline to make `heater` demand stationary before fitting `ARMA(p,q)`, and write the `statsmodels` code for both `SARIMA(2,1,1)(1,0,3,12)` and `Holt-Winters ETS`.',
            qZh: '(1) [8分] 说明在拟合 ARMA 前将月度销量平稳化的三步流水线，并写出 `SARIMA(2,1,1)(1,0,3,12)` 与 `Holt-Winters ETS` 的预测代码。',
            rubric: `• <b>3-Step Stabilization</b>: (1) <b>Box-Cox transform</b> to stabilize expanding variance; (2) <b>Deseasonalize</b> (subtract monthly means or lag-12 seasonal difference); (3) <b>First-order differencing</b> (<code>.diff(1)</code>) to remove trend (check stationarity via KPSS test $p > 0.05$).<br/>
<pre class="atom-code-wrap">from statsmodels.tsa.arima.model import ARIMA
from statsmodels.tsa.exponential_smoothing.ets import ETSModel

sarima_fc = ARIMA(train_bc, order=(2,1,1), seasonal_order=(1,0,3,12)).fit().forecast(12)
hw_fc = ETSModel(train_bc, trend='add', seasonal='add', seasonal_periods=12).fit().forecast(12)</pre>`
          },
          {
            id: 'ma5_2',
            qEn: '(2) [6 pts] When training an LSTM on hourly sensor sequences (`TRAIN_SPLIT = 50000`), how must feature normalization be computed to avoid data leakage, and why is LSTM preferred over Vanilla RNN?',
            qZh: '(2) [6分] 训练 LSTM 时如何正确计算标准化统计量以防数据泄露？为什么选 LSTM 而非普通 Vanilla RNN？',
            rubric: `• Compute mean and standard deviation <b>exclusively on the training slice</b> <code>data[:TRAIN_SPLIT]</code>, then apply <code>(data - train_mean) / train_std</code> to all splits.<br/>
• Vanilla RNN suffers from the <b>vanishing gradient problem</b> and forgets long-range historical dependencies; <b>LSTM</b> uses gated cell memory (sigmoid 0–1 gates) to selectively retain long-term and short-term patterns.`
          },
          {
            id: 'ma5_3',
            qEn: '(3) [6 pts] For automated defect classification on $64\\times 64$ product images across 4 defect classes, summarize the standard CNN layer pipeline, name which layers contain trainable parameters, and state the output activation function.',
            qZh: '(3) [6分] 对 4 分类产品缺陷图像识别，写出 CNN 标准层序列、指出哪些层含可训练参数，以及输出层激活函数。',
            rubric: `• <b>Pipeline</b>: <code>Convolution → ReLU → Max Pooling → Flattening → Fully Connected (Dense) Layers</code>.<br/>
• <b>Trainable Parameters</b>: ONLY <b>Convolution (CONV)</b> and <b>Fully Connected (FC)</b> layers have trainable weights (ReLU, MaxPool, and Flatten have zero trainable parameters).<br/>
• <b>Output Layer</b>: 4 output nodes with <b>Softmax</b> activation (outputs class probabilities summing to 1; pick $\\arg\\max_j p_j$).`
          }
        ]
      }
    ]
  }
};
