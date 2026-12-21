import test from "node:test";
import assert from "node:assert/strict";
import {
  diagnosticBlockResult,
  diagnosticQuestions,
  practiceLevelForDiagnosticLevel,
} from "./diagnostic.js";

test("each subject has ten blocks of ten distinct, answerable questions", () => {
  for (const [subject, blocks] of Object.entries(diagnosticQuestions)) {
    assert.equal(blocks.length, 10, subject);
    const prompts = new Set();
    for (const block of blocks) {
      assert.equal(block.length, 10, subject);
      for (const question of block) {
        assert.ok(!prompts.has(question.prompt), `${subject}: ${question.prompt}`);
        prompts.add(question.prompt);
        assert.equal(question.options.length, 4);
        assert.equal(new Set(question.options).size, 4);
        assert.ok(question.answer >= 0 && question.answer < 4);
        assert.ok(question.explanation);
      }
    }
    assert.equal(prompts.size, 100);
  }
});

test("a block needs eight correct answers and the check stops on failure", () => {
  assert.deepEqual(diagnosticBlockResult(0, 7), { passed: false, level: 0, complete: true });
  assert.deepEqual(diagnosticBlockResult(0, 8), { passed: true, level: 10, complete: false });
  assert.deepEqual(diagnosticBlockResult(1, 7), { passed: false, level: 10, complete: true });
  assert.deepEqual(diagnosticBlockResult(8, 8), { passed: true, level: 90, complete: false });
  assert.deepEqual(diagnosticBlockResult(9, 7), { passed: false, level: 90, complete: true });
  assert.deepEqual(diagnosticBlockResult(9, 8), { passed: true, level: 100, complete: true });
});

test("unlocked levels lead to the intended playground practice stages", () => {
  assert.equal(practiceLevelForDiagnosticLevel(0), "basic");
  assert.equal(practiceLevelForDiagnosticLevel(10), "basic");
  assert.equal(practiceLevelForDiagnosticLevel(20), "upper-basic");
  assert.equal(practiceLevelForDiagnosticLevel(40), "secondary");
  assert.equal(practiceLevelForDiagnosticLevel(60), "exam-prep");
  assert.equal(practiceLevelForDiagnosticLevel(80), "university");
  assert.equal(practiceLevelForDiagnosticLevel(100), "university");
});
