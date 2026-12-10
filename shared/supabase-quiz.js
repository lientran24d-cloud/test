window.LighthouseQuizCloud = (() => {
  const SUPABASE_URL = "https://fiurbtdjtmpkdpngewxe.supabase.co";
  const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZpdXJidGRqdG1wa2Rwbmdld3hvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQyMzg0NDEsImV4cCI6MjA5OTgxNDQ0MX0.9fzk44RLS9cckvIRNGaHHyoksWs8pH-ubG3xtKChHTI";

  const headers = {
    "apikey": SUPABASE_ANON_KEY,
    "Authorization": `Bearer ${SUPABASE_ANON_KEY}`,
    "Content-Type": "application/json",
    "Prefer": "return=representation"
  };

  async function saveResult(record) {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/quiz_results`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          test_id: record.testId,
          student_name: record.name,
          class_name: record.className || "",
          correct_count: record.correct,
          total_questions: record.total,
          score_ten: parseFloat(record.score),
          submitted_at: record.submittedAt
        })
      });
      if (!res.ok) return null;
      const rows = await res.json();
      return rows[0] || null;
    } catch (err) {
      return null;
    }
  }

  async function fetchResults(testId) {
    try {
      const url = `${SUPABASE_URL}/rest/v1/quiz_results?test_id=eq.${encodeURIComponent(testId)}&order=created_at.desc`;
      const res = await fetch(url, { headers });
      if (!res.ok) return null;
      const rows = await res.json();
      return rows.map(r => ({
        id: r.id,
        name: r.student_name,
        className: r.class_name,
        correct: r.correct_count,
        total: r.total_questions,
        score: Number(r.score_ten).toFixed(1),
        submittedAt: r.submitted_at
      }));
    } catch (err) {
      return null;
    }
  }

  async function clearResults(testId) {
    try {
      const url = `${SUPABASE_URL}/rest/v1/quiz_results?test_id=eq.${encodeURIComponent(testId)}`;
      const res = await fetch(url, { method: "DELETE", headers });
      return res.ok;
    } catch (err) {
      return false;
    }
  }

  return { saveResult, fetchResults, clearResults };
})();
