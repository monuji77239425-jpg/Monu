export default function handler(req, res) {
  const { number, key } = req.query;

  if (key !== "MONU_API") {
    return res.status(403).json({ error: "Invalid API Key" });
  }

  const data = [
    {
      name: "Rahul Sharma",
      father_name: "Ramesh Sharma",
      address: "Delhi",
      email: "rahul@test.com",
      phone: "9876543210",
      alt_phone: "9123456780",
      sim: "Airtel",
      city: "Delhi"
    },
    {
      name: "Amit Verma",
      father_name: "Suresh Verma",
      address: "Noida",
      email: "amit@test.com",
      phone: "9876543211",
      alt_phone: "9123456781",
      sim: "Jio",
      city: "Noida"
    },
    {
      name: "Vikas Yadav",
      father_name: "Rajesh Yadav",
      address: "Gurgaon",
      email: "vikas@test.com",
      phone: "9876543212",
      alt_phone: "9123456782",
      sim: "VI",
      city: "Gurgaon"
    },
    {
      name: "Ankit Kumar",
      father_name: "Mahesh Kumar",
      address: "Panipat",
      email: "ankit@test.com",
      phone: "9876543213",
      alt_phone: "9123456783",
      sim: "Airtel",
      city: "Panipat"
    },
    {
      name: "Rohit Singh",
      father_name: "Dinesh Singh",
      address: "Jaipur",
      email: "rohit@test.com",
      phone: "9876543214",
      alt_phone: "9123456784",
      sim: "Jio",
      city: "Jaipur"
    },
    {
      name: "Sandeep Gupta",
      father_name: "Naresh Gupta",
      address: "Delhi",
      email: "sandeep@test.com",
      phone: "9876543215",
      alt_phone: "9123456785",
      sim: "VI",
      city: "Delhi"
    },
    {
      name: "Manish Patel",
      father_name: "Raj Patel",
      address: "Ahmedabad",
      email: "manish@test.com",
      phone: "9876543216",
      alt_phone: "9123456786",
      sim: "Airtel",
      city: "Ahmedabad"
    },
    {
      name: "Deepak Mishra",
      father_name: "Shyam Mishra",
      address: "Varanasi",
      email: "deepak@test.com",
      phone: "9876543217",
      alt_phone: "9123456787",
      sim: "Jio",
      city: "Varanasi"
    },
    {
      name: "Karan Mehta",
      father_name: "Ravi Mehta",
      address: "Mumbai",
      email: "karan@test.com",
      phone: "9876543218",
      alt_phone: "9123456788",
      sim: "VI",
      city: "Mumbai"
    },
    {
      name: "Arjun Nair",
      father_name: "Suresh Nair",
      address: "Kochi",
      email: "arjun@test.com",
      phone: "9876543219",
      alt_phone: "9123456789",
      sim: "Airtel",
      city: "Kochi"
    }
  ];

  const result = data.find(user => user.phone === number);

  if (!result) {
    return res.json({ status: "not found" });
  }

  res.json({
    status: "success",
    data: result
  });
}
