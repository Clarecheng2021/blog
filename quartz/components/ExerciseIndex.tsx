type Chapter = [string, [string, string, string][]]
type Part = { title: string; path: string; chapters: Chapter[] }

// Keep Quartz's existing heading IDs so previously shared links remain valid.
const parts: Part[] = [
  {
    title: "上篇 · 信息量与信道",
    path: "/信息论与编码基础_八道习题完整解答_博客版",
    chapters: [
      ["离散信源", [
        ["2.1", "掷骰子的自信息量", "21-掷骰子的自信息量"],
        ["2.2", "身高与条件自信息量", "22-女孩身高与大学生身份的条件自信息量"],
        ["2.9", "数字信源的熵", "29-数字信源的熵"],
      ]],
      ["离散信道", [
        ["3.1", "二输入二输出信道", "31-二输入二输出信道的信息量"],
        ["3.2", "四字母信道的互信息", "32-四字母对称信道的平均互信息"],
        ["3.6", "二元对称信道容量", "36-二元对称信道的熵与信道容量"],
      ]],
      ["波形信源与波形信道", [
        ["4.3", "微分熵及其变换", "43-连续随机变量的微分熵及其变换"],
        ["4.7", "香农公式与信道容量", "47-香农公式与信道容量"],
      ]],
    ],
  },
  {
    title: "下篇 · 信源与信道编码",
    path: "/coding-exercises",
    chapters: [
      ["信源编码", [
        ["5.1", "信源编码的压缩极限", "51信源编码能压缩到什么程度"],
        ["5.3", "唯一可译码的判定", "53六组码中哪些能唯一译码"],
        ["5.15", "三种编码的效率比较", "515霍夫曼码香农码和费诺码的效率"],
      ]],
      ["差错控制编码", [
        ["6.4", "码组的最小距离", "64八个码组的最小距离"],
        ["6.5", "检错与纠错能力", "65检错与纠错能否同时做到"],
      ]],
      ["线性分组码", [
        ["7.1", "生成矩阵与校验矩阵", "71由生成矩阵求全部码字与校验矩阵"],
        ["7.2", "标准阵列译码表", "72完整标准阵列译码表"],
        ["7.3", "伴随式与错误定位", "73由伴随式判断错误"],
      ]],
      ["循环码", [
        ["8.2", "生成多项式与系统码", "82验证生成多项式并求系统码字"],
        ["8.6", "对偶码与纠错能力", "86求循环码的对偶码标准矩阵与纠错能力"],
      ]],
    ],
  },
]

export function ExerciseIndex({ full = false }: { full?: boolean }) {
  return (
    <nav class={full ? "ex-index ex-full" : "ex-index ex-side"} aria-label={full ? "全部习题" : "章节导航"}>
      {!full && <>
        <input type="checkbox" id="ex-toggle" aria-label="显示习题目录" />
        <label for="ex-toggle">目录</label>
      </>}
      <div class="ex-list">
        {!full && <a class="ex-top" href="/">习题总目录 <small>7 章 · 18 题</small></a>}
        {parts.map(({ title, path, chapters }) => (
          <section>
            <a class="ex-part" href={path}>{title}</a>
            {chapters.map(([name, questions]) => (
              <details open={full}>
                <summary><span>第 {questions[0][0][0]} 章</span>{name}</summary>
                {questions.map(([number, label, anchor]) => (
                  <a class="ex-question" href={path + "#" + anchor}>
                    <span>{number}</span>{label}
                  </a>
                ))}
              </details>
            ))}
          </section>
        ))}
      </div>
    </nav>
  )
}
