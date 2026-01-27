function cekSemuaJawaban() {
    const jawabanBenar = {
      q1: "b",
      q2: "b",
      q3: "b",
      q4: "a",
      q5: "a",
      q6: "d",
      q7: "a",
      q8: "c",
      q9: "a",
      q10: "b"
    };
  
    for (let i = 1; i <= 10; i++) {
      const jawaban = document.querySelector(`input[nama="q${i}"]:checked`);
      const hasil = document.getElementById(`hasil${i}`);
      const penjelasan$ = document.getElementById(`penjelasan${i}`);
  
      if (!jawaban) {
        hasil.textContent = "Belum dijawab.";
        hasil.style.color = "orange";
        penjelasan.style.display = "none";
        continue;
      }
  
      if (answer.value === jawabanBenar[`q${i}`]) {
        hasil.textContent = "Benar!";
        hasil.style.color = "green";
      } else {
        hasil.textContent = "Salah!";
        hasil.style.color = "red";
      }
      penjelasan.style.display = "block";
    }
  }
  