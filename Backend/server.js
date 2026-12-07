const express = require("express");
const cors =require("cors")

const app = express();
const PORT =3000;

app.use(cors());
app.use(express.json())

function validateNumber(number) {
    if (number === undefined || number === null || number === "") {
        return {
            valid: false,
            message: "Input tidak boleh kosong"
        }
    }
    const value = String(number);
    if (!/^\d+$/.test(value)) {
      return {
            valid: false,
            message: "Input berupa angka bulat"
        }
    }

    const parsedNumber = Number(value);
     if (!Number.isSafeInteger(parsedNumber)) {
      return {
            valid: false,
            message: "angka terlalu besar"
        }
    }

    return {
            valid: true,
            value: parsedNumber
    }
}

function generateSegitiga(number) {
    const digits = String(number);
    const result = [];

    for(let i=0; i<digits.length; i++){
        const row = digits[i] + "0".repeat(digits.length - i - 1);

        result.push(row)
    }

    return result;
}

function generateBilanganGanjil(number) {
   
    const result = [];

    for(let i=1; i<=number; i +=2){

        result.push(i)
    }

    return result;
}

function generateBilanganPrima(number) {
   
    const result = [];

    for(let i=2; i<=number; i ++){
        let isPrima = true;
        for (let j =2; j <= Math.sqrt(i); j++) {
            if (i % j === 0) {
                isPrima = false
                break
            }
        }
        if (isPrima) {
            result.push(i)
        }
    }

    return result;
}



app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "API running!"
    })
})

app.post("/api/validate", (req, res) => {
    const validation = validateNumber(req.body.number)

    if (!validation.valid) {
        return res.status(400).json({
            success: false,
            message:  validation.message
        })

    }
    return res.json({
        valid: true,
        message:  "input angka valid",
        data: validation.value
    })
})

app.post("/api/segitiga", (req, res) => {
      const validation = validateNumber(req.body.number)

    if (!validation.valid) {
        return res.status(400).json({
            success: false,
            message:  validation.message
        })

    }

    const result = generateSegitiga(validation.value);

    res.json({
        success: true,
        data: result
    })
})

app.post("/api/ganjil", (req, res) => {
      const validation = validateNumber(req.body.number)

    if (!validation.valid) {
        return res.status(400).json({
            success: false,
            message:  validation.message
        })

    }

    const result = generateBilanganGanjil(validation.value);

    res.json({
        success: true,
        data: result
    })
})
app.post("/api/prima", (req, res) => {
      const validation = validateNumber(req.body.number)

    if (!validation.valid) {
        return res.status(400).json({
            success: false,
            message:  validation.message
        })

    }

    const result = generateBilanganPrima(validation.value);

    res.json({
        success: true,
        data: result
    })
})

app.listen(PORT, () => {
    console.log(`Server runnning on http:localhost:${PORT}`)
})
