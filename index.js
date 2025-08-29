import express from "express";

const app = express();
app.use(express.json());

const FULL_NAME = "krish_sahu";   
const DOB = "11082003";           
const EMAIL = "krish.sahu2022@vitstudent.ac.in";
const ROLL_NUMBER = "22BLC1171";

// POST /bfhl
app.post("/bfhl", (req, res) => {
  try {
    const { data } = req.body;
    if (!Array.isArray(data)) {
      return res.status(400).json({ is_success: false, message: "Invalid input" });
    }

    let even_numbers = [];
    let odd_numbers = [];
    let alphabets = [];
    let special_characters = [];
    let sum = 0;

    data.forEach(item => {
      if (/^-?\d+$/.test(item)) {   
        let num = parseInt(item, 10);
        (num % 2 === 0 ? even_numbers : odd_numbers).push(item);
        sum += num;
      } else if (/^[a-zA-Z]+$/.test(item)) { 
        alphabets.push(item.toUpperCase());
      } else {
        special_characters.push(item);
      }
    });

    let allChars = alphabets.join("");
    let reversed = allChars.split("").reverse();
    let concat_string = reversed
      .map((ch, idx) => (idx % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase()))
      .join("");

    res.status(200).json({
      is_success: true,
      user_id: `${FULL_NAME}_${DOB}`,
      email: EMAIL,
      roll_number: ROLL_NUMBER,
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum: sum.toString(),
      concat_string
    });
  } catch (err) {
    res.status(500).json({ is_success: false, message: "Server error" });
  }
});

app.get("/", (req, res) => {
  res.send("BFHL API is running");
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Server running on port 3000");
});
