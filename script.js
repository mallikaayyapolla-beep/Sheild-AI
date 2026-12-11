function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.style.display = "none";
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.style.display = "block";
    }
}

function analyzeMessage(type) {
    const input = document.getElementById(type + "Input");
    const resultBox = document.getElementById(type + "Result");

    const message = input.value.trim().toLowerCase();

    if (!message) {
        alert("Please enter a message or URL.");
        return;
    }

    const suspiciousWords = [
        "otp", "password", "pin", "cvv",
        "winner", "prize", "urgent",
        "blocked", "click here", "verify now",
        "send money", "claim now", "bank account"
    ];

    let score = 0;
    let reasons = [];

    suspiciousWords.forEach(word => {
        if (message.includes(word)) {
            score += 15;
            reasons.push("Suspicious word found: " + word);
        }
    });

    if (type === "url") {
        try {
            const url = new URL(
                message.startsWith("http") ? message : "https://" + message
            );

            if (url.protocol !== "https:") {
                score += 15;
                reasons.push("Website does not use HTTPS.");
            }

            if (/^\d{1,3}(\.\d{1,3}){3}$/.test(url.hostname)) {
                score += 25;
                reasons.push("URL uses an IP address as its host.");
            }

            if (url.hostname.includes("xn--")) {
                score += 20;
                reasons.push("URL contains an encoded domain name.");
            }

        } catch {
            score += 30;
            reasons.push("URL format appears invalid.");
        }
    }

    score = Math.min(score, 100);

    let level;
    let className;

    if (score >= 50) {
        level = "High Risk";
        className = "danger";
    } else if (score >= 20) {
        level = "Medium Risk";
        className = "warning";
    } else {
        level = "Low Risk";
        className = "safe";
    }

    resultBox.style.display = "block";

    resultBox.innerHTML = `
        <h2 class="${className}">${level}</h2>
        <h3>Risk Score: ${score}/100</h3>
        <h3>Analysis Details:</h3>
        <ul>
            ${reasons.length
                ? reasons.map(reason => `<li>${reason}</li>`).join("")
                : "<li>No suspicious keywords detected.</li>"}
        </ul>
        <p><strong>Safety Advice:</strong>
        Never share OTPs, passwords or banking details.
        Verify suspicious messages independently.</p>
        <p><small>This is a basic rule-based demonstration,
        not a guarantee that the content is safe.</small></p>
    `;
}