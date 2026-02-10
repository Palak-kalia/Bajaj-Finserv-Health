
require("dotenv").config();
const fetch = require("node-fetch");

const express = require("express");
const app = express();
console.log("Gemini key exists:", !!process.env.GEMINI_API_KEY);


// Middleware to read JSON
app.use(express.json());

// Health API
app.get("/health", (req, res) => {
    res.status(200).json({
        is_success: true,
        official_email: "palak0676.be23@chitkara.edu.in"
    });
});

function generateFibonacci(n) {
    if (n === 0) return [];
    if (n === 1) return [0];

    const fib = [0, 1];
    for (let i = 2; i < n; i++) {
        fib.push(fib[i - 1] + fib[i - 2]);
    }
    return fib;
}

function isPrime(num) {
    if (num <= 1) return false;
    if (num === 2) return true;

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

function gcd(a, b) {
    while (b !== 0) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

function hcfOfArray(arr) {
    return arr.reduce((acc, curr) => gcd(acc, curr));
}

function lcm(a, b) {
    return (a * b) / gcd(a, b);
}

function lcmOfArray(arr) {
    return arr.reduce((acc, curr) => lcm(acc, curr));
}

const PORT = 3000;
app.post("/bfhl", async (req, res) => {
    const body = req.body;
    const keys = Object.keys(body);

    // exactly one key required
    if (keys.length !== 1) {
        return res.status(400).json({
            is_success: false,
            message: "Exactly one key is required"
        });
    }

    const key = keys[0];

    // ---------- FIBONACCI ----------
    if (key === "fibonacci") {
        const n = body.fibonacci;

        if (typeof n !== "number" || n < 0) {
            return res.status(400).json({
                is_success: false,
                message: "Fibonacci value must be a non-negative number"
            });
        }

        return res.status(200).json({
            is_success: true,
            official_email: "palak0676.be23@chitkara.edu.in",
            data: generateFibonacci(n)
        });
    }

    // ---------- PRIME ----------
    else if (key === "prime") {
        const arr = body.prime;

        if (!Array.isArray(arr)) {
            return res.status(400).json({
                is_success: false,
                message: "Prime input must be an array"
            });
        }

        const result = arr.filter(num => isPrime(num));

        return res.status(200).json({
            is_success: true,
            official_email: "palak0676.be23@chitkara.edu.in",
            data: result
        });
    }

    // ---------- HCF ----------
    else if (key === "hcf") {
        const arr = body.hcf;

        if (!Array.isArray(arr) || arr.length === 0) {
            return res.status(400).json({
                is_success: false,
                message: "HCF input must be a non-empty array"
            });
        }

        return res.status(200).json({
            is_success: true,
            official_email: "palak0676.be23@chitkara.edu.in",
            data: hcfOfArray(arr)
        });
    }

    // ---------- LCM ----------
    else if (key === "lcm") {
        const arr = body.lcm;

        if (!Array.isArray(arr) || arr.length === 0) {
            return res.status(400).json({
                is_success: false,
                message: "LCM input must be a non-empty array"
            });
        }

        return res.status(200).json({
            is_success: true,
            official_email: "palak0676.be23@chitkara.edu.in",
            data: lcmOfArray(arr)
        });
    }
        // ---------- AI ----------
    else if (key === "AI") {
        const question = body.AI;

        if (typeof question !== "string" || question.trim() === "") {
            return res.status(400).json({
                is_success: false,
                message: "AI input must be a non-empty string"
            });
        }

        try {
            const url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";

            const response = await fetch(`${url}?key=${process.env.GEMINI_API_KEY}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [
                                {
                                    text: `${question}. Answer in ONE WORD only.`
                                }
                            ]
                        }
                    ]
                })
            });

            const data = await response.json();

            const answer =
                data.candidates?.[0]?.content?.parts?.[0]?.text
                    ?.trim()
                    ?.split(" ")[0] || "Unknown";

            return res.status(200).json({
                is_success: true,
                official_email: "palak0676.be23@chitkara.edu.in",
                data: answer
            });
        } catch (err) {
            console.error(err);
            return res.status(500).json({
                is_success: false,
                message: "AI service failed"
            });
        }
    }



    // ---------- INVALID ----------
    else {
        return res.status(400).json({
            is_success: false,
            message: "Invalid key"
        });
    }
});



app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

