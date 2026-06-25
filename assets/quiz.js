/* ============================================================
   Quiz — a tiny, dependency-free active-recall widget.
   Shared across every lesson. Immediate feedback, locks each
   question after a choice, tracks a score.

   Usage in a lesson:
     <div class="quiz" data-quiz></div>
     <script src="../assets/quiz.js"></script>
     <script>
       Quiz.render(document.currentScript.previousElementSibling, {
         title: "Check yourself",
         questions: [
           { prompt: "…?",
             options: [
               { text: "answer a", correct: true  },
               { text: "answer b", correct: false },
             ],
             explain: "why the right answer is right." }
         ]
       });
     </script>

   Design rule honoured by callers (not enforced here): every
   option in a question should be the same word/character count
   so layout leaks no clues about the answer.
   ============================================================ */
(function (global) {
  "use strict";

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function render(root, data) {
    if (!root) return;
    root.classList.add("quiz");
    root.innerHTML = "";

    var head = el("div", "quiz-head", "Retrieval practice");
    root.appendChild(head);
    if (data.title) root.appendChild(el("h3", null, data.title));

    var total = data.questions.length;
    var answered = 0;
    var correct = 0;

    var score = el("div", "quiz-score");
    var update = function () {
      score.textContent = "Score: " + correct + " / " + total +
        (answered === total ? "  —  every rung counted. Spaced review beats cramming; revisit this tomorrow." : "");
      if (answered === total) score.classList.add("show");
    };

    data.questions.forEach(function (q, qi) {
      var block = el("div", "quiz-q");
      block.appendChild(el("p", "quiz-prompt", (qi + 1) + ". " + q.prompt));

      var explain = el("div", "quiz-explain");
      explain.textContent = q.explain || "";

      var locked = false;
      q.options.forEach(function (opt) {
        var btn = el("button", "quiz-opt");
        btn.type = "button";
        btn.appendChild(document.createTextNode(opt.text));
        var mark = el("span", "mark");
        btn.appendChild(mark);

        btn.addEventListener("click", function () {
          if (locked) return;
          locked = true;
          answered++;
          // lock all options in this question
          Array.prototype.forEach.call(block.querySelectorAll(".quiz-opt"), function (b) {
            b.disabled = true;
          });
          if (opt.correct) {
            btn.classList.add("correct");
            mark.textContent = "✓";
            correct++;
          } else {
            btn.classList.add("wrong");
            mark.textContent = "✗";
            // reveal the correct one
            Array.prototype.forEach.call(block.querySelectorAll(".quiz-opt"), function (b, bi) {
              if (q.options[bi].correct) {
                b.classList.add("correct");
                b.querySelector(".mark").textContent = "✓";
              }
            });
          }
          explain.classList.add("show");
          update();
        });

        block.appendChild(btn);
      });

      block.appendChild(explain);
      root.appendChild(block);
    });

    root.appendChild(score);
  }

  global.Quiz = { render: render };
})(window);
