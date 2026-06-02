import { NextResponse } from "next/server";
import connectDB from "@/app/db";
import Product from "@/app/models/models/Product";

export async function GET() {
    await connectDB();
    await Product.deleteMany();

    await Product.insertMany([
        {
            title: "Blue Sneakers",
            description: "Comfortable and stylish blue sneakers for everyday wear.",
            price: 59.99,
            image: "https://loremflickr.com/320/320/blue,sneakers?lock=101",
        },
        {
            title: "Red T-Shirt",
            description: "Soft and breathable red t-shirt for casual outings.",
            price: 19.99,
            image: "https://loremflickr.com/320/320/red,t-shirt?lock=102",
        },
        {
            title: "Denim Jacket",
            description: "Classic denim jacket that pairs well with any casual outfit.",
            price: 69.99,
            image: "https://loremflickr.com/320/320/denim,jacket?lock=103",
        },
        {
            title: "White Running Shoes",
            description: "Lightweight running shoes designed for comfort and support.",
            price: 74.99,
            image: "https://loremflickr.com/320/320/white,running,shoes?lock=104",
        },
        {
            title: "Leather Wallet",
            description: "Compact leather wallet with multiple card slots and a clean finish.",
            price: 24.99,
            image: "https://loremflickr.com/320/320/leather,wallet?lock=105",
        },
        {
            title: "Sports Watch",
            description: "Durable sports watch with a sleek design for active lifestyles.",
            price: 89.99,
            image: "https://loremflickr.com/320/320/sports,watch?lock=106",
        },
        {
            title: "Grey Joggers",
            description: "Soft grey joggers with a comfortable waistband and modern fit.",
            price: 34.99,
            image: "https://loremflickr.com/320/320/grey,joggers?lock=107",
        },
        {
            title: "Canvas Backpack",
            description: "Spacious canvas backpack suitable for school, work, or travel.",
            price: 49.99,
            image: "https://loremflickr.com/320/320/canvas,backpack?lock=108",
        },
        {
            title: "Wireless Headphones",
            description: "Over-ear wireless headphones with clear sound and cushioned ear cups.",
            price: 99.99,
            image: "https://loremflickr.com/320/320/wireless,headphones?lock=109",
        },
        {
            title: "Green Polo Shirt",
            description: "Classic green polo shirt made from breathable cotton fabric.",
            price: 29.99,
            image: "https://loremflickr.com/320/320/green,polo,shirt?lock=110",
        },
        {
            title: "Sunglasses",
            description: "Stylish sunglasses with UV protection for bright outdoor days.",
            price: 44.99,
            image: "https://loremflickr.com/320/320/sunglasses?lock=111",
        },
        {
            title: "Brown Belt",
            description: "Adjustable brown belt with a simple buckle and durable finish.",
            price: 21.99,
            image: "https://loremflickr.com/320/320/brown,belt?lock=112",
        },
        {
            title: "Formal Shirt",
            description: "Crisp formal shirt perfect for office wear and special occasions.",
            price: 36.99,
            image: "https://loremflickr.com/320/320/formal,shirt?lock=113",
        },
        {
            title: "Travel Duffel Bag",
            description: "Roomy duffel bag with strong handles and a practical zip closure.",
            price: 54.99,
            image: "https://loremflickr.com/320/320/duffel,bag?lock=114",
        },
        {
            title: "Black Cap",
            description: "Minimal black cap with an adjustable strap for a comfortable fit.",
            price: 14.99,
            image: "https://loremflickr.com/320/320/black,cap?lock=115",
        },
        {
            title: "Casual Shorts",
            description: "Lightweight casual shorts ideal for warm days and relaxed weekends.",
            price: 27.99,
            image: "https://loremflickr.com/320/320/casual,shorts?lock=116",
        },
        {
            title: "Fitness Gloves",
            description: "Padded fitness gloves designed to improve grip during workouts.",
            price: 18.99,
            image: "https://loremflickr.com/320/320/fitness,gloves?lock=117",
        },
        {
            title: "Classic Wristwatch",
            description: "Elegant wristwatch with a simple dial and comfortable strap.",
            price: 79.99,
            image: "https://loremflickr.com/320/320/classic,wristwatch?lock=118",
        },
        {
            title: "Winter Beanie",
            description: "Soft knit beanie that keeps you warm during colder weather.",
            price: 16.99,
            image: "https://loremflickr.com/320/320/winter,beanie?lock=119",
        },
        {
            title: "Black Hoodie",
            description: "Warm black hoodie with a relaxed fit for daily comfort.",
            price: 39.99,
            image: "https://loremflickr.com/320/320/black,hoodie?lock=120",
        },
    ]);

    return NextResponse.json({ message: "Database seeded successfully" });
}