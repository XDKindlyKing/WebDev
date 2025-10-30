const machines = {
    1: {
      name: "Shining Crane",
      brief: "A fast, reliable claw machine featuring LED indicators and customizable claw strength.",
      isRigged: true,
      verdict: "RIGGED: Payout based winning.",
      image: "images/shining_crane.jpg"
    },
    2: {
      name: "E-Claw",
      brief: "Known for its precision claw control and multiple difficulty modes.",
      isRigged: true,
      verdict: "RIGGED: Uses payout programming.",
      image: "images/e-claw.jpg"
    },
    3: {
      name: "SEGA UFO Catcher",
      brief: "Compact to large arcade crane famous for precise prize layouts.",
      isRigged: true,
      verdict: "RIGGED: Configurable payout/grip logic.",
      image: "images/SegaUFOCatcher.png"
    },
    4: {
      name: "Skill Crane",
      brief: "Classic merchandiser crane (mechanical or refurbished electronic).",
      isRigged: true,
      verdict: "RIGGED: Often adjusted by operators.",
      image: "images/skill-claw.jpg"
    },
    5: {
      name: "Jaycar GT4305",
      brief: "Small countertop toy-style claw for home or casual use.",
      isRigged: false,
      verdict: "Basic retail unit; limited payout programming.",
      image: "images/GT4305.jpg"
    }
  };
  
  // Read machine id from URL
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id"));
  const container = document.getElementById("machineDetails");
  
  if (!id || !machines[id]) {
    container.innerHTML = "<h2>Machine Not Found</h2><p>Please return to the catalogue.</p>";
  } else {
    const m = machines[id];
    const statusText = m.isRigged ? "YES - IT'S RIGGED!" : "NO - IT'S SAFE!";
    const statusClass = m.isRigged ? "status-rigged" : "status-not-rigged";
  
    container.innerHTML = `
      <div class="machine-name" style="text-align:center;">${m.name}</div>
  
      <div class="machine-image-area" style="margin:1rem 0; text-align:center;">
        <img src="${m.image}" alt="${m.name}" style="max-width:100%; border-radius:8px;" />
      </div>
  
      <div class="rigged-status" style="text-align:center;">
        <h2>To Rig or Not to Rig. That is the Question...</h2>
        <div class="status-badge ${statusClass}">${statusText}</div>
      </div>
  
      <div class="brief-details" style="margin-top:1rem;">
        <p>${m.brief}</p>
      </div>
  
      <div class="verdict-details" style="margin-top:1rem;">
        <h3>Final Verdict</h3>
        <p><strong>${m.verdict}</strong></p>
      </div>
    `;
  }
  