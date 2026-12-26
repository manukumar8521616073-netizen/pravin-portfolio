
// ==========================================
// PRAVIN KUMAR | CYBERSECURITY PORTFOLIO
// FINAL CLEAN JAVASCRIPT
// ==========================================


// ==========================================
// 1. CYBER SCROLL PROGRESS
// ==========================================

const progressBar = document.querySelector(".scroll-progress");

window.addEventListener("scroll", () => {

    if (!progressBar) return;

    const scrollTop = window.scrollY;

    const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress =
        scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

    progressBar.style.width = progress + "%";

});


// ==========================================
// 2. SCROLL REVEAL ANIMATION
// ==========================================

const sections = document.querySelectorAll("section");

sections.forEach((section) => {
    section.classList.add("reveal");
});

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    sections.forEach((section) => {
        observer.observe(section);
    });

} else {

    sections.forEach((section) => {
        section.classList.add("active");
    });

}


// ==========================================
// 3. BINARY EFFECT ON SCROLLING
// ==========================================

const binaryLayer = document.getElementById("binaryLayer");

let lastBinaryTime = 0;

window.addEventListener("scroll", () => {

    if (!binaryLayer) return;

    const now = Date.now();

    if (now - lastBinaryTime < 100) return;

    lastBinaryTime = now;

    for (let i = 0; i < 4; i++) {

        const digit = document.createElement("span");

        digit.className = "binary-digit";

        digit.textContent = Math.random() > 0.5 ? "0" : "1";

        digit.style.left = Math.random() * 100 + "vw";

        digit.style.top = Math.random() * 100 + "vh";

        binaryLayer.appendChild(digit);

        setTimeout(() => {
            digit.remove();
        }, 1300);

    }

});


// ==========================================
// 4. CYBERSECURITY TYPING ANIMATION
// ==========================================

const typingText = document.getElementById("typing-text");

const words = [
    "Cybersecurity Student",
    "Ethical Hacking Learner",
    "Network Security Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeAnimation() {

    if (!typingText) return;

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingText.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {

            deleting = true;

            setTimeout(typeAnimation, 1500);

            return;

        }

    } else {

        typingText.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            wordIndex = (wordIndex + 1) % words.length;

        }

    }

    setTimeout(typeAnimation, deleting ? 50 : 100);

}

if (typingText) {
    typeAnimation();
}


// ==========================================
// 5. NEON CURSOR TRAIL
// ==========================================

let lastParticleTime = 0;

document.addEventListener("mousemove", (event) => {

    const now = Date.now();

    if (now - lastParticleTime < 30) return;

    lastParticleTime = now;

    const particle = document.createElement("div");

    particle.className = "cursor-particle";

    particle.style.left = event.clientX + "px";

    particle.style.top = event.clientY + "px";

    document.body.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, 700);

});


// ==========================================
// 6. HACKER TERMINAL INTRO
// ==========================================

const introTerminal = document.getElementById("terminal-intro");

const terminalLine = document.getElementById("terminal-line");

const terminalMessages = [
    "Loading cybersecurity portfolio...",
    "Initializing system modules...",
    "Checking security protocols...",
    "Environment ready."
];

let messageIndex = 0;

function runTerminal() {

    if (!introTerminal || !terminalLine) return;

    terminalLine.textContent = terminalMessages[messageIndex];

    messageIndex++;

    if (messageIndex < terminalMessages.length) {

        setTimeout(runTerminal, 650);

    } else {

        setTimeout(() => {

            introTerminal.classList.add("show-status");

            setTimeout(() => {

                introTerminal.classList.add("hide");

            }, 900);

        }, 500);

    }

}

if (introTerminal && terminalLine) {
    runTerminal();
}


// ==========================================
// 7. MY TOOLS SHOW / HIDE BUTTON
// ==========================================

const toolsButton = document.getElementById("toolsButton");

const toolsContainer = document.querySelector(".tools-container");

if (toolsButton && toolsContainer) {

    toolsButton.addEventListener("click", function () {

        toolsContainer.classList.toggle("show");

        if (toolsContainer.classList.contains("show")) {

            toolsButton.textContent = "Hide Tools";

        } else {

            toolsButton.textContent = "Click Here";

        }

    });

}


// ==========================================
// 8. OLD KALI TERMINAL POPUP
// ==========================================

const toolCards = document.querySelectorAll(".tool-card");

const toolTerminal = document.getElementById("tool-terminal");

const toolTerminalOutput =
    document.getElementById("tool-terminal-output");

const terminalToolName =
    document.getElementById("terminal-tool-name");

let terminalTimer = null;

let terminalSession = 0;


// ==========================================
// 9. TOOL COMMANDS AND SIMULATED OUTPUT
// ==========================================

const toolCommands = {

    "Nmap": {
        command: "nmap -sV 127.0.0.1",
        output: [
            ["info", "Starting Nmap scan..."],
            ["info", "Initiating service detection..."],
            ["normal", "PORT     STATE    SERVICE"],
            ["success", "22/tcp   open     ssh"],
            ["success", "80/tcp   open     http"],
            ["success", "443/tcp  open     https"],
            ["success", "Scan simulation completed."]
        ]
    },

    "Wireshark": {
        command: "wireshark",
        output: [
            ["info", "Launching Wireshark..."],
            ["normal", "Initializing packet analyzer..."],
            ["normal", "Loading capture interfaces..."],
            ["success", "Wireshark interface ready."],
            ["info", "Waiting for packet capture..."]
        ]
    },

    "Metasploit": {
        command: "msfconsole",
        output: [
            ["info", "Starting Metasploit Framework..."],
            ["normal", "Loading framework modules..."],
            ["normal", "Initializing console..."],
            ["success", "Metasploit console simulation ready."]
        ]
    },

    "Burp Suite": {
        command: "burpsuite",
        output: [
            ["info", "Starting Burp Suite..."],
            ["normal", "Initializing proxy services..."],
            ["normal", "Loading extensions..."],
            ["success", "Burp Suite simulation ready."]
        ]
    },

    "John the Ripper": {
        command: "john --help",
        output: [
            ["info", "John the Ripper password auditing tool"],
            ["normal", "Checking supported formats..."],
            ["normal", "Loading command options..."],
            ["success", "Help information loaded."]
        ]
    },

    "Git & GitHub": {
        command: "git --version",
        output: [
            ["info", "Checking Git installation..."],
            ["success", "git version 2.x (sample output)"],
            ["success", "Version control environment ready."]
        ]
    }

};


// ==========================================
// 10. SHOW TOOL TERMINAL
// ==========================================

function showToolTerminal(toolName) {

    if (!toolTerminal || !toolTerminalOutput || !terminalToolName) {
        return;
    }

    const tool = toolCommands[toolName];

    if (!tool) return;

    clearTimeout(terminalTimer);

    const currentSession = ++terminalSession;

    toolTerminal.classList.add("active");

    terminalToolName.textContent =
        "KALI TERMINAL - " + toolName;

    toolTerminalOutput.innerHTML = "";

    const prompt = document.createElement("div");

    prompt.className = "terminal-info";

    prompt.textContent = "┌──(pravin㉿kali)-[~]";

    toolTerminalOutput.appendChild(prompt);

    const command = document.createElement("div");

    command.className = "command";

    command.textContent = "└─$ " + tool.command;

    toolTerminalOutput.appendChild(command);

    let index = 0;

    function showNextLine() {

        if (currentSession !== terminalSession) return;

        if (index < tool.output.length) {

            const [type, text] = tool.output[index];

            const line = document.createElement("div");

            if (type === "success") {

                line.className = "terminal-success";

            } else if (type === "info") {

                line.className = "terminal-info";

            } else {

                line.className = "terminal-muted";

            }

            line.textContent = text;

            toolTerminalOutput.appendChild(line);

            toolTerminalOutput.scrollTop =
                toolTerminalOutput.scrollHeight;

            index++;

            terminalTimer = setTimeout(showNextLine, 450);

        } else {

            const cursor = document.createElement("div");

            cursor.className = "terminal-info";

            cursor.textContent = "└─$ ▋";

            toolTerminalOutput.appendChild(cursor);

        }

    }

    terminalTimer = setTimeout(showNextLine, 500);

}


// ==========================================
// 11. HIDE TOOL TERMINAL
// ==========================================

function hideToolTerminal() {

    clearTimeout(terminalTimer);

    terminalSession++;

    if (toolTerminal) {

        toolTerminal.classList.remove("active");

    }

}


// ==========================================
// 12. TOOL CARD HOVER EVENTS
// ==========================================

toolCards.forEach((card) => {

    const heading = card.querySelector("h3");

    if (!heading) return;

    const toolName = heading.textContent.trim();

    card.addEventListener("mouseenter", () => {

        showToolTerminal(toolName);

    });

    card.addEventListener("mouseleave", () => {

        hideToolTerminal();

    });

});
