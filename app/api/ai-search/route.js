import OpenAI from "openai";
import connectDB from "@/lib/db;
import Product from "@/models/Product";

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

const aiRes = await client.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [
        { role: "user", content: "Convert this into a short product keyword (single word): " + query }
    ]
});
const keyword = aiRes.choices[0].message.content.trim();
console.log("Generate 10 short product keywords  related to this query, seprated by commas:" + query);   
console.log("AI Keyword:", keyword);
await connectDB();
const products = await Product.find({
    title: { $regex: keyword, $options: "i" },
});

export async function POST(req) {
    const { query } = await req.json();
    const aiRes = await client.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
            { role: "user", content: "Your output should be of just one word. Convert this into a short product keyword" + query }
        ]
    });
    const keyword = aiRes.choices[0].message.content.trim();
    console.log("AI Keyword:", keyword);
    await connectDB();
    const products = await Product.find({
        $or: [
            { title: { $regex: query, $options: "i" } },
            { description: { $regex: query, $options: "i" } },
            { category: { $regex: query, $options: "i" } },
        ],
    });
    return Response.json(products);
}
