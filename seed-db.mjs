import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error("DATABASE_URL environment variable not set");
  process.exit(1);
}

async function seedDatabase() {
  let connection;
  try {
    // Parse DATABASE_URL
    const url = new URL(DATABASE_URL);
    const config = {
      host: url.hostname,
      user: url.username,
      password: url.password,
      database: url.pathname.slice(1),
      port: url.port || 3306,
      ssl: { rejectUnauthorized: false },
    };

    connection = await mysql.createConnection(config);
    console.log("✓ Connected to database");

    // Clear existing data
    await connection.execute("DELETE FROM reviews");
    await connection.execute("DELETE FROM notifications");
    await connection.execute("DELETE FROM payments");
    await connection.execute("DELETE FROM appointments");
    await connection.execute("DELETE FROM availability");
    await connection.execute("DELETE FROM barbers");
    await connection.execute("DELETE FROM services");
    console.log("✓ Cleared existing data");

    // Insert services
    const services = [
      {
        name: "Classic Haircut",
        description: "Traditional haircut with precision styling",
        price: "25.00",
        duration: 30,
      },
      {
        name: "Fade Haircut",
        description: "Modern fade with sharp lines and detail work",
        price: "30.00",
        duration: 35,
      },
      {
        name: "Beard Trim",
        description: "Professional beard shaping and grooming",
        price: "20.00",
        duration: 20,
      },
      {
        name: "Full Grooming",
        description: "Complete haircut and beard trim package",
        price: "50.00",
        duration: 60,
      },
      {
        name: "Hair Styling",
        description: "Special styling for events and occasions",
        price: "35.00",
        duration: 40,
      },
    ];

    for (const service of services) {
      await connection.execute(
        "INSERT INTO services (name, description, price, duration, isActive) VALUES (?, ?, ?, ?, true)",
        [service.name, service.description, service.price, service.duration]
      );
    }
    console.log(`✓ Inserted ${services.length} services`);

    // Insert barbers
    const barbers = [
      {
        userId: 1,
        name: "Marcus Johnson",
        bio: "Expert in modern cuts and fades",
        specialties: JSON.stringify(["Classic Haircut", "Fade Haircut", "Full Grooming"]),
        rating: "4.9",
      },
      {
        userId: 2,
        name: "David Chen",
        bio: "Specialist in beard grooming",
        specialties: JSON.stringify(["Beard Trim", "Full Grooming", "Hair Styling"]),
        rating: "4.8",
      },
      {
        userId: 3,
        name: "James Wilson",
        bio: "Creative styling and precision cuts",
        specialties: JSON.stringify(["Hair Styling", "Classic Haircut", "Fade Haircut"]),
        rating: "4.7",
      },
    ];

    for (const barber of barbers) {
      await connection.execute(
        "INSERT INTO barbers (userId, name, bio, specialties, rating, reviewCount, isActive) VALUES (?, ?, ?, ?, ?, 0, true)",
        [barber.userId, barber.name, barber.bio, barber.specialties, barber.rating]
      );
    }
    console.log(`✓ Inserted ${barbers.length} barbers`);

    // Insert availability (working hours)
    const availability = [];
    for (let barberId = 1; barberId <= 3; barberId++) {
      // Monday to Friday: 9 AM to 7 PM
      for (let day = 1; day <= 5; day++) {
        availability.push([barberId, day, "09:00", "19:00", true]);
      }
      // Saturday: 10 AM to 6 PM
      availability.push([barberId, 6, "10:00", "18:00", true]);
      // Sunday: Closed
    }

    for (const [barberId, day, startTime, endTime, isAvailable] of availability) {
      await connection.execute(
        "INSERT INTO availability (barberId, dayOfWeek, startTime, endTime, isAvailable) VALUES (?, ?, ?, ?, ?)",
        [barberId, day, startTime, endTime, isAvailable]
      );
    }
    console.log(`✓ Inserted ${availability.length} availability slots`);

    console.log("\n✅ Database seeded successfully!");
    console.log("\nServices available:");
    services.forEach((s) => console.log(`  - ${s.name} ($${s.price})`));
    console.log("\nBarbers:");
    barbers.forEach((b) => console.log(`  - ${b.name} (Rating: ${b.rating})`));
  } catch (error) {
    console.error("❌ Error seeding database:", error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

seedDatabase();
