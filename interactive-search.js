const citySelect = document.getElementById("city");
const daySelect = document.getElementById("day");
const typeSelect = document.getElementById("type");
const searchBtn = document.getElementById("searchBtn");
const resultsDiv = document.getElementById("results");

searchBtn.addEventListener("click", () => {
  const city = citySelect.value;
  const day = daySelect.value;
  const type = typeSelect.value;

  resultsDiv.innerHTML = "";

  if (!city || !day || !type) {
    resultsDiv.innerHTML = "<p>Please select all filters.</p>";
    return;
  }

  const matches = churches.filter(church => {
    return (
      church.city === city &&
      church.schedule[day] &&
      church.schedule[day][type] &&
      church.schedule[day][type].length > 0
    );
  });

  if (matches.length === 0) {
    resultsDiv.innerHTML = "<p>No results found.</p>";
    return;
  }

  matches.forEach(church => {
    const times = church.schedule[day][type].join(", ");

    const card = document.createElement("div");
    card.classList.add("church-card");

    card.innerHTML = `
      <h3>${church.name}</h3>
      <p><strong>Address:</strong> ${church.address}</p>
      <p><strong>${capitalize(type)} Time:</strong> ${times}</p>
      <p><strong>Day:</strong> ${day}</p>
    `;

    resultsDiv.appendChild(card);
  });
});

function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

//OBJECT OPTIONS
const churches = [
  {
    name: "St. Bridgete Catholic Church",
    city: "Las Vegas",
    address: "220 N. 14th St., Las Vegas, NV 89101",
    schedule: {
      Monday: {
        mass: [],
        confession: [],
        adoration: ["Perpetual"]
      },
      Tuesday: {
        mass: ["7:00 PM - Spanish"],
        confession: ["6:00 - 6:50 PM (Spanish)"],
        adoration: ["9:00 AM – 5:00 PM"]
      },
      Wednesday: {
        mass: ["6:00 PM - English"],
        confession: [],
        adoration: ["Perpetual"]
      },
      Thursday: {
        mass: ["6:00 PM - English"],
        confession: [],
        adoration: []
      },
      Friday: {
        mass: ["7:00 AM"],
        confession: [],
        adoration: ["Perpetual"]
      },
      Saturday: {
        mass: ["9:00 AM English || 5:00 PM - Vigil"],
        confession: ["4:00 - 4:50 PM (English)"],
        adoration: ["Perpetual"]
      },
      Sunday: {
        mass: ["7:00 AM - English || 9:00 AM - Spanish || 11:00 AM - English || 1:00 PM - Spanish || 5:00 PM - English w/ Filipino music"],
        confession: [],
        adoration: ["Perpetual"]
      }
    }
  }, 

  {
    name: "St. Anne Catholic Church",
    city: "Las Vegas",
    address: "1901 South Maryland Parkway Las Vegas, Nevada 89104",
    schedule: {
      Monday: {
        mass: ["7:30 AM - English"],
        confession: [],
        adoration: ["8:00 AM - 4:00 PM"]
      },
      Tuesday: {
        mass: ["7:30 AM - English"],
        confession: [],
        adoration: ["8:00 AM - 4:00 PM"]
      },
      Wednesday: {
        mass: ["7:30 AM - English || 7:00 PM - Spanish"],
        confession: ["5:00 PM - 5:30 PM (Spanish)"],
        adoration: ["8:00 AM - 4:00 PM"]
      },
      Thursday: {
        mass: ["7:30 AM - English || 7:00 PM - Spanish"],
        confession: [],
        adoration: ["6:00 PM - 7:00 PM (Spanish)"]
      },
      Friday: {
        mass: ["7:30 AM - English || 7:00 PM - Spanish || 9:00 PM - Latin"],
        confession: ["8:00 PM - 9:00 PM"],
        adoration: ["8:00 AM - 12:00 PM"]
      },
      Saturday: {
        mass: ["7:30 AM - English"],
        confession: ["3:00 PM - 3:45 PM"],
        adoration: []
      },
      Sunday: {
        mass: ["6:00 AM - Spanish || 8:00 AM - English || 10:00 AM - Spanish || 12:00 PM - English || 2:00 PM - Spanish || 4:00 PM - Vigil || 5:00 PM - English || 6:00 PM - Vigil (Spanish) || 7:00 PM - Spanish"],
        confession: [],
        adoration: []
      }
    }
  },
  {
  name: "St. Francis De Sales Catholic Church",
  city: "Las Vegas",
  address: "1111 N. Michael Way, Las Vegas, NV 89108",
  schedule: {
    Monday: {
      mass: ["7:30 AM"],
      confession: [],
      adoration: []
    },
    Tuesday: {
      mass: ["7:30 AM"],
      confession: [],
      adoration: []
    },
    Wednesday: {
      mass: ["7:30 AM || 7:00 PM - Spanish"],
      confession: ["5:00 PM - 6:45 PM (Spanish)"],
      adoration: []
    },
    Thursday: {
      mass: ["7:30 AM"],
      confession: [],
      adoration: ["6:00 PM - 7:00 PM (Not on Holidays)"]
    },
    Friday: {
      mass: ["7:30 AM"],
      confession: [],
      adoration: ["3:00 PM - 4:00 PM (First Fridays)"]
    },
    Saturday: {
      mass: ["8:00 AM || 4:00 PM - Vigil || 7:00 PM - Vigil (Spanish)"],
      confession: ["3:00 PM - 3:30 PM"],
      adoration: []
    },
    Sunday: {
      mass: [
        "6:30 AM || 8:30 AM - Spanish || 11:00 AM || 1:00 PM || 5:00 PM || 7:00 PM - Spanish"
      ],
      confession: [],
      adoration: ["8:00 AM - 8:30 AM"]
    }
  }
},

{
  name: "Holy Family Catholic Church",
  city: "Las Vegas",
  address: "4490 S. Mountain Vista St., Las Vegas, NV 89121",
  schedule: {
    Monday: {
      mass: ["7:30 AM"],
      confession: [],
      adoration: []
    },
    Tuesday: {
      mass: ["7:30 AM"],
      confession: [],
      adoration: ["8:00 AM - 2:00 PM"]
    },
    Wednesday: {
      mass: ["7:30 AM"],
      confession: [],
      adoration: ["8:00 AM - 2:00 PM"]
    },
    Thursday: {
      mass: ["7:30 AM - Spanish"],
      confession: [],
      adoration: ["8:00 AM - 2:00 PM"]
    },
    Friday: {
      mass: ["7:30 AM"],
      confession: [],
      adoration: []
    },
    Saturday: {
      mass: ["7:30 AM || 4:00 PM - Vigil"],
      confession: ["8:00 AM - 10:00 AM (English & Spanish)"],
      adoration: []
    },
    Sunday: {
      mass: [
        "8:00 AM || 10:00 AM - Spanish || 12:00 PM || 2:00 PM - Spanish || 5:00 PM - Spanish || 7:00 PM - Spanish"
      ],
      confession: [],
      adoration: []
    }
  }
},

{
  name: "St. Francis of Assisi Catholic Church",
  city: "Henderson",
  address: "2300 Sunridge Heights Parkway, Henderson, NV 89052",
  schedule: {
    Monday: {
      mass: ["7:30 AM"],
      confession: [],
      adoration: []
    },
    Tuesday: {
      mass: ["7:30 AM"],
      confession: [],
      adoration: []
    },
    Wednesday: {
      mass: ["7:30 AM"],
      confession: [],
      adoration: []
    },
    Thursday: {
      mass: ["7:30 AM"],
      confession: [],
      adoration: []
    },
    Friday: {
      mass: ["7:30 AM"],
      confession: [],
      adoration: ["8:00 AM - 12:00 PM (1st Friday)"]
    },
    Saturday: {
      mass: ["7:30 AM || 4:00 PM - Vigil || 5:30 PM - Vigil"],
      confession: ["8:00 AM - 9:00 AM (or by appointment)"],
      adoration: []
    },
    Sunday: {
      mass: [
        "7:30 AM || 9:30 AM || 11:30 AM || 5:00 PM - Youth Mass"
      ],
      confession: [],
      adoration: []
    }
  }
},

{
  name: "Holy Spirit Catholic Church",
  city: "Las Vegas",
  address: "5830 Mesa Park Dr., Las Vegas, NV 89135",
  schedule: {
    Monday: {
      mass: ["7:30 AM"],
      confession: [],
      adoration: []
    },
    Tuesday: {
      mass: ["7:30 AM"],
      confession: [],
      adoration: []
    },
    Wednesday: {
      mass: ["7:30 AM"],
      confession: [],
      adoration: []
    },
    Thursday: {
      mass: ["7:30 AM"],
      confession: [],
      adoration: ["8:00 AM - 6:00 PM (First Thursdays)"]
    },
    Friday: {
      mass: ["7:30 AM"],
      confession: [],
      adoration: []
    },
    Saturday: {
      mass: ["7:30 AM || 4:00 PM - Vigil"],
      confession: ["9:00 AM - 10:00 AM"],
      adoration: []
    },
    Sunday: {
      mass: ["7:30 AM || 9:30 AM || 12:30 PM || 5:00 PM"],
      confession: [],
      adoration: []
    }
  }
},

{
  name: "Our Lady of Las Vegas Catholic Church",
  city: "Las Vegas",
  address: "3050 Alta Drive, Las Vegas, NV 89107",
  schedule: {
    Monday: {
      mass: ["8:00 AM"],
      confession: [],
      adoration: []
    },
    Tuesday: {
      mass: ["8:00 AM"],
      confession: [],
      adoration: []
    },
    Wednesday: {
      mass: ["8:00 AM"],
      confession: [],
      adoration: []
    },
    Thursday: {
      mass: ["8:00 AM"],
      confession: [],
      adoration: []
    },
    Friday: {
      mass: ["8:00 AM || 7:00 PM (First Fridays)"],
      confession: ["5:15 PM - 6:00 PM (First Fridays)"],
      adoration: ["8:30 AM - 9:30 AM (1st Fridays following Mass)"]
    },
    Saturday: {
      mass: ["4:00 PM - Vigil"],
      confession: ["3:00 PM - 4:00 PM"],
      adoration: []
    },
    Sunday: {
      mass: [
        "7:30 AM || 9:30 AM || 11:30 AM || 1:00 PM - Polish || 5:30 PM - Music in Tagalog"
      ],
      confession: [],
      adoration: []
    }
  }
},

{
  name: "St. Joseph, Husband of Mary Catholic Church",
  city: "Las Vegas",
  address: "7260 West Sahara Avenue, Las Vegas, NV 89117",
  schedule: {
    Monday: {
      mass: ["8:00 AM || 6:00 PM"],
      confession: [],
      adoration: ["8:35 AM - 5:00 PM"]
    },
    Tuesday: {
      mass: ["8:00 AM || 6:00 PM"],
      confession: ["4:30 PM - 5:30 PM"],
      adoration: ["8:35 AM - 5:00 PM"]
    },
    Wednesday: {
      mass: ["8:00 AM || 6:00 PM"],
      confession: [],
      adoration: ["8:35 AM - 5:00 PM"]
    },
    Thursday: {
      mass: ["8:00 AM || 6:00 PM"],
      confession: [],
      adoration: ["8:35 AM - 5:00 PM"]
    },
    Friday: {
      mass: ["8:00 AM || 6:00 PM"],
      confession: [],
      adoration: ["8:35 AM - 5:00 PM"]
    },
    Saturday: {
      mass: ["8:00 AM || 4:30 PM - Vigil"],
      confession: ["8:30 AM - 9:00 AM (Immediately after Mass)"],
      adoration: []
    },
    Sunday: {
      mass: ["8:00 AM || 10:00 AM || 12:00 PM || 2:00 PM || 5:30 PM || 4:30 PM - Vigil"],
      confession: [],
      adoration: []
    }
  }
},

{
  name: "St. Elizabeth Ann Seton Catholic Church",
  city: "Las Vegas",
  address: "1811 Pueblo Vista Drive, Las Vegas, NV 89128",
  schedule: {
    Monday: {
      mass: ["8:00 AM"],
      confession: [],
      adoration: ["9:00 AM - 7:00 PM (Mater Dei Chapel)"]
    },
    Tuesday: {
      mass: ["8:00 AM"],
      confession: [],
      adoration: ["9:00 AM - 7:00 PM (Mater Dei Chapel)"]
    },
    Wednesday: {
      mass: ["8:00 AM"],
      confession: [],
      adoration: ["9:00 AM - 7:00 PM (Mater Dei Chapel)"]
    },
    Thursday: {
      mass: ["8:00 AM"],
      confession: [],
      adoration: ["9:00 AM - 7:00 PM (Mater Dei Chapel)"]
    },
    Friday: {
      mass: ["8:00 AM"],
      confession: [],
      adoration: ["9:00 AM - 7:00 PM (Mater Dei Chapel)"]
    },
    Saturday: {
      mass: ["8:00 AM || 4:00 PM - Vigil"],
      confession: ["8:45 AM - 9:30 AM"],
      adoration: ["9:00 AM - 3:00 PM"]
    },
    Sunday: {
      mass: ["6:00 AM || 8:00 AM || 10:00 AM || 12:00 PM || 4:00 PM || 6:00 PM || 4:00 PM - Vigil"],
      confession: [],
      adoration: []
    }
  }
},

{
  name: "St. Thomas More Catholic Community",
  city: "Henderson",
  address: "130 N. Pecos Rd, Henderson, NV 89074",
  schedule: {
    Monday: {
      mass: ["8:00 AM"],
      confession: [],
      adoration: []
    },
    Tuesday: {
      mass: ["8:00 AM"],
      confession: [],
      adoration: []
    },
    Wednesday: {
      mass: ["8:00 AM"],
      confession: ["4:50 PM - 5:50 PM"],
      adoration: []
    },
    Thursday: {
      mass: ["8:00 AM"],
      confession: [],
      adoration: []
    },
    Friday: {
      mass: ["8:00 AM"],
      confession: [],
      adoration: ["8:30 AM - 10:00 AM (1st Fridays)"]
    },
    Saturday: {
      mass: ["8:00 AM || 4:00 PM - Vigil"],
      confession: ["8:00 AM - 9:30 AM (or by appointment during the week)"],
      adoration: []
    },
    Sunday: {
      mass: ["8:00 AM || 10:00 AM || 12:00 PM || 5:30 PM || 4:00 PM - Vigil"],
      confession: [],
      adoration: []
    }
  }
},

{
  name: "St. Peter the Apostle Roman Catholic Church",
  city: "Henderson",
  address: "204 S. Boulder Highway, Henderson, NV 89015",
  schedule: {
    Monday: {
      mass: ["8:00 AM"],
      confession: [],
      adoration: []
    },
    Tuesday: {
      mass: ["8:00 AM"],
      confession: [],
      adoration: []
    },
    Wednesday: {
      mass: ["8:00 AM || 6:00 PM - Spanish"],
      confession: ["5:00 PM - 6:00 PM (English & Spanish)"],
      adoration: []
    },
    Thursday: {
      mass: ["8:00 AM"],
      confession: ["8:20 AM - 9:00 AM"],
      adoration: []
    },
    Friday: {
      mass: ["8:00 AM"],
      confession: [],
      adoration: ["8:30 AM - 3:00 PM (In The Side Chapel)"]
    },
    Saturday: {
      mass: ["8:00 AM || 5:00 PM - Vigil"],
      confession: ["4:00 PM - 4:45 PM"],
      adoration: []
    },
    Sunday: {
      mass: ["8:00 AM || 10:00 AM || 12:00 PM || 2:00 PM - Spanish || 5:00 PM || 5:00 PM - Vigil"],
      confession: [],
      adoration: []
    }
  }
},

{
  name: "Saint Sharbel [Maronite] Catholic Church",
  city: "Las Vegas",
  address: "10325 Rancho Destino Road, Las Vegas, NV 89183",
  schedule: {
    Monday: {
      mass: ["8:00 AM"],
      confession: ["7:30 AM - 7:55 AM"],
      adoration: ["7:00 AM - 6:00 PM"]
    },
    Tuesday: {
      mass: ["8:00 AM"],
      confession: ["7:30 AM - 7:55 AM"],
      adoration: ["7:00 AM - 6:00 PM"]
    },
    Wednesday: {
      mass: ["8:00 AM"],
      confession: ["7:30 AM - 7:55 AM"],
      adoration: ["7:00 AM - 6:00 PM"]
    },
    Thursday: {
      mass: ["8:00 AM"],
      confession: ["7:30 AM - 7:55 AM"],
      adoration: ["7:00 AM - 6:00 PM"]
    },
    Friday: {
      mass: ["8:00 AM"],
      confession: ["7:30 AM - 7:55 AM"],
      adoration: ["7:00 AM - 6:00 PM"]
    },
    Saturday: {
      mass: [],
      confession: ["4:00 PM - 4:20 PM"],
      adoration: ["7:00 AM - 6:00 PM"]
    },
    Sunday: {
      mass: [
        "9:30 AM || 11:30 AM - Arabic || 4:30 PM - Vigil || 5:00 PM - Spanish (1st Sun) || 5:00 PM - Tagalog (2nd Sun)"
      ],
      confession: [
        "9:00 AM - 9:25 AM",
        "11:00 AM - 11:25 AM - Arabic",
        "4:30 PM - 4:55 PM - Spanish (1st Sun)"
      ],
      adoration: ["7:00 AM - 6:00 PM"]
    }
  }
},

{
  name: "St. John the Baptist Catholic Church",
  city: "Laughlin",
  address: "3055 El Mirage Way, Laughlin, NV 89029",
  schedule: {
    Monday: {
      mass: ["8:00 AM"],
      confession: [],
      adoration: []
    },
    Tuesday: {
      mass: ["8:00 AM"],
      confession: [],
      adoration: []
    },
    Wednesday: {
      mass: [],
      confession: [],
      adoration: []
    },
    Thursday: {
      mass: [],
      confession: [],
      adoration: ["9:00 AM - 3:00 PM (September-April only)"]
    },
    Friday: {
      mass: ["8:00 AM"],
      confession: [],
      adoration: []
    },
    Saturday: {
      mass: [],
      confession: ["5:45 PM - 6:00 PM (15 minutes before each Mass)"],
      adoration: []
    },
    Sunday: {
      mass: [
        "4:00 PM - Vigil (Riverside Resort, 1650 Casino Drive)",
        "6:00 PM - Vigil (St. John's Church, 3055 El Mirage Way)",
        "8:00 AM (St. John's Church, 3055 El Mirage Way)",
        "10:00 AM (Riverside Resort, 1650 Casino Drive)",
        "12:00 PM (Riverside Resort, 1650 Casino Drive)"
      ],
      confession: [],
      adoration: []
    }
  }
},

{
  name: "St. Christopher Catholic Church",
  city: "North Las Vegas",
  address: "1840 North Bruce Street, North Las Vegas, NV 89030",
  schedule: {
    Monday: {
      mass: ["8:30 AM"],
      confession: [],
      adoration: []
    },
    Tuesday: {
      mass: ["8:30 AM || 6:00 PM - Spanish"],
      confession: [],
      adoration: ["5:00 PM - 6:00 PM (Spanish)"]
    },
    Wednesday: {
      mass: ["8:30 AM"],
      confession: [],
      adoration: []
    },
    Thursday: {
      mass: ["8:30 AM || 6:00 PM - Spanish"],
      confession: ["4:00 PM - 6:00 PM (Spanish)"],
      adoration: []
    },
    Friday: {
      mass: ["8:30 AM"],
      confession: ["5:00 PM - 6:00 PM"],
      adoration: []
    },
    Saturday: {
      mass: [],
      confession: [],
      adoration: []
    },
    Sunday: {
      mass: [
        "5:00 PM - Vigil",
        "7:00 PM - Vigil (Spanish)",
        "6:30 AM (Spanish)",
        "8:30 AM",
        "10:00 AM",
        "12:00 PM (Spanish)",
        "2:00 PM (Spanish)",
        "5:00 PM (Spanish)",
        "7:00 PM (Spanish)"
      ],
      confession: [],
      adoration: []
    }
  }
},

{
  name: "Prince of Peace Catholic Chapel",
  city: "Las Vegas",
  address: "5485 East Charleston Boulevard, Las Vegas, NV 89142",
  schedule: {
    Monday: {
      mass: ["8:30 AM (chapel)"],
      confession: [],
      adoration: []
    },
    Tuesday: {
      mass: ["8:30 AM (chapel)"],
      confession: [],
      adoration: []
    },
    Wednesday: {
      mass: ["8:30 AM (chapel) || 6:00 PM"],
      confession: [],
      adoration: []
    },
    Thursday: {
      mass: ["8:30 AM (chapel)"],
      confession: ["4:30 PM - 6:30 PM (Spanish, English and Spanish)"],
      adoration: ["5:00 PM - 6:30 PM"]
    },
    Friday: {
      mass: ["8:30 AM (chapel)"],
      confession: [],
      adoration: ["9:00 AM - 10:00 AM (First Fridays after 8:30 AM Mass)"]
    },
    Saturday: {
      mass: [],
      confession: [],
      adoration: []
    },
    Sunday: {
      mass: [
        "4:00 PM - Vigil",
        "6:00 PM - Vigil (Spanish)",
        "6:00 AM (Spanish)",
        "8:00 AM",
        "10:00 AM",
        "12:00 PM",
        "2:00 PM (Spanish)",
        "4:00 PM",
        "6:00 PM (Spanish)"
      ],
      confession: [],
      adoration: []
    }
  }
},


{
  name: "Christ the King Catholic Church",
  city: "Las Vegas",
  address: "4925 S. Torrey Pines Dr., Las Vegas, NV 89118",
  schedule: {
    Monday: {
      mass: ["8:30 AM"],
      confession: [],
      adoration: ["7:00 AM - 3:00 PM (Chapel)"]
    },
    Tuesday: {
      mass: ["8:30 AM"],
      confession: [],
      adoration: ["7:00 AM - 3:00 PM (Chapel)"]
    },
    Wednesday: {
      mass: ["8:30 AM"],
      confession: [],
      adoration: ["7:00 AM - 3:00 PM (Chapel)"]
    },
    Thursday: {
      mass: ["8:30 AM"],
      confession: [],
      adoration: []
    },
    Friday: {
      mass: ["8:30 AM"],
      confession: [],
      adoration: ["9:00 AM - 3:00 PM (Immediately after 8:30 AM Mass)"]
    },
    Saturday: {
      mass: ["8:30 AM"],
      confession: ["9:00 AM - 10:00 AM (Immediately after 8:30 AM Mass)"],
      adoration: ["7:00 AM - 3:00 PM (Closed during confession time)"]
    },
    Sunday: {
      mass: [
        "4:00 PM - Vigil",
        "7:30 AM",
        "9:30 AM - American Sign Language",
        "11:30 AM",
        "1:30 PM - Spanish",
        "3:30 PM"
      ],
      confession: [],
      adoration: ["7:00 AM - 3:00 PM (Chapel)"]
    }
  }
},


{
  name: "Guardian Angel Cathedral",
  city: "Las Vegas",
  address: "302 Cathedral Way, Las Vegas, NV 89109",
  schedule: {
    Monday: {
      mass: ["9:00 AM", "12:10 PM"],
      confession: ["8:15 AM - 8:50 AM", "11:30 AM - 11:55 AM (*most weekdays)"],
      adoration: []
    },
    Tuesday: {
      mass: ["9:00 AM", "12:10 PM"],
      confession: ["8:15 AM - 8:50 AM", "11:30 AM - 11:55 AM (*most weekdays)"],
      adoration: []
    },
    Wednesday: {
      mass: ["9:00 AM", "12:10 PM"],
      confession: ["8:15 AM - 8:50 AM", "11:30 AM - 11:55 AM (*most weekdays)"],
      adoration: []
    },
    Thursday: {
      mass: ["9:00 AM", "12:10 PM"],
      confession: ["8:15 AM - 8:50 AM", "11:30 AM - 11:55 AM (*most weekdays)"],
      adoration: []
    },
    Friday: {
      mass: ["9:00 AM", "12:10 PM"],
      confession: ["8:15 AM - 8:50 AM", "11:30 AM - 11:55 AM (*most weekdays)"],
      adoration: []
    },
    Saturday: {
      mass: [],
      confession: ["1:30 PM - 2:15 PM"],
      adoration: []
    },
    Sunday: {
      mass: [
        "2:30 PM - Vigil (Sunday vigil mass)",
        "4:30 PM - Vigil",
        "7:30 AM",
        "9:00 AM",
        "11:00 AM",
        "1:00 PM"
      ],
      confession: [],
      adoration: []
    }
  }
},

{
  name: "St. Anthony of Padua Catholic Church",
  city: "Las Vegas",
  address: "6350 North Fort Apache Rd, Las Vegas, NV 89149",
  schedule: {
    Monday: {
      mass: ["9:00 AM", "6:00 PM"],
      confession: [],
      adoration: ["9:30 AM - 8:00 PM (in the chapel)"]
    },
    Tuesday: {
      mass: ["9:00 AM", "6:00 PM"],
      confession: [],
      adoration: ["9:30 AM - 8:00 PM (in the chapel)"]
    },
    Wednesday: {
      mass: ["9:00 AM", "6:00 PM"],
      confession: [],
      adoration: ["9:30 AM - 8:00 PM (in the chapel)"]
    },
    Thursday: {
      mass: ["9:00 AM", "6:00 PM"],
      confession: [],
      adoration: ["9:30 AM - 8:00 PM (in the chapel)"]
    },
    Friday: {
      mass: ["9:00 AM", "6:00 PM"],
      confession: ["4:00 PM - 5:30 PM"],
      adoration: ["9:30 AM - 8:00 PM (in the chapel)"]
    },
    Saturday: {
      mass: ["8:30 AM"],
      confession: ["9:00 AM - 11:00 AM"],
      adoration: []
    },
    Sunday: {
      mass: [
        "4:00 PM - Vigil",
        "6:00 AM - Quiet Mass",
        "8:00 AM",
        "10:00 AM",
        "12:00 PM",
        "4:00 PM"
      ],
      confession: [],
      adoration: []
    }
  }
},

{
  name: "La Virgen De Guadalupe",
  city: "Mesquite",
  address: "401 Canyon Crest Blvd., Mesquite, NV 89027",
  schedule: {
    Monday: {
      mass: ["9:00 AM - Communion Service"],
      confession: [],
      adoration: []
    },
    Tuesday: {
      mass: ["12:00 PM"],
      confession: [],
      adoration: []
    },
    Wednesday: {
      mass: ["9:00 AM"],
      confession: [],
      adoration: []
    },
    Thursday: {
      mass: ["9:00 AM"],
      confession: ["9:30 AM - 11:00 AM"],
      adoration: ["9:30 AM - 5:00 PM"]
    },
    Friday: {
      mass: ["9:00 AM"],
      confession: [],
      adoration: []
    },
    Saturday: {
      mass: ["4:00 PM - Vigil", "6:00 PM - Vigil (Spanish)"],
      confession: [],
      adoration: []
    },
    Sunday: {
      mass: ["8:00 AM", "10:00 AM - Spanish", "12:00 PM"],
      confession: [],
      adoration: []
    }
  }
},

{
  name: "St. Thomas Aquinas Catholic Newman Community",
  city: "Las Vegas",
  address: "4765 Brussels St., Las Vegas, NV 89119",
  schedule: {
    Monday: {
      mass: ["12:05 PM (during school year)"],
      confession: [],
      adoration: []
    },
    Tuesday: {
      mass: ["12:05 PM (during school year)"],
      confession: [],
      adoration: []
    },
    Wednesday: {
      mass: ["12:05 PM (during school year)"],
      confession: [],
      adoration: []
    },
    Thursday: {
      mass: ["12:05 PM (during school year)"],
      confession: [],
      adoration: []
    },
    Friday: {
      mass: [],
      confession: [],
      adoration: []
    },
    Saturday: {
      mass: [],
      confession: [],
      adoration: []
    },
    Sunday: {
      mass: ["11:00 AM", "7:00 PM"],
      confession: [],
      adoration: []
    }
  }
},

{
  name: "Shrine of the Most Holy Redeemer",
  city: "Las Vegas",
  address: "55 East Reno Ave, Las Vegas, NV 89119",
  schedule: {
    Monday: {
      mass: ["12:10 PM"],
      confession: ["11:30 AM - 12:00 PM"],
      adoration: ["1:00 PM - 3:30 PM"]
    },
    Tuesday: {
      mass: ["12:10 PM"],
      confession: ["11:30 AM - 12:00 PM"],
      adoration: ["1:00 PM - 3:30 PM"]
    },
    Wednesday: {
      mass: ["12:10 PM"],
      confession: ["11:30 AM - 12:00 PM"],
      adoration: ["1:00 PM - 3:30 PM"]
    },
    Thursday: {
      mass: ["12:10 PM"],
      confession: ["11:30 AM - 12:00 PM"],
      adoration: ["1:00 PM - 3:30 PM"]
    },
    Friday: {
      mass: ["12:10 PM"],
      confession: ["11:30 AM - 12:00 PM"],
      adoration: ["1:00 PM - 3:30 PM"]
    },
    Saturday: {
      mass: [],
      confession: ["2:30 PM - 3:30 PM"],
      adoration: []
    },
    Sunday: {
      mass: [
        "4:00 PM - Vigil",
        "8:00 AM",
        "10:00 AM",
        "12:00 PM",
        "2:00 PM - Latin, Traditional (Usus Antiquior) Latin Mass (Missa Cantata)",
        "5:00 PM - Spanish"
      ],
      confession: [],
      adoration: []
    }
  }
},

{
  name: "St. John Neumann",
  city: "North Las Vegas",
  address: "2575 West El Campo Grande Avenue, North Las Vegas, NV 89031",
  schedule: {
    Monday: {
      mass: ["6:00 PM (and St. Joseph Novena - moves to 8:00 AM on civic holidays)"],
      confession: ["5:00 PM - 5:50 PM"],
      adoration: []
    },
    Tuesday: {
      mass: ["8:00 AM"],
      confession: [],
      adoration: []
    },
    Wednesday: {
      mass: ["8:00 AM"],
      confession: [],
      adoration: []
    },
    Thursday: {
      mass: ["8:00 AM"],
      confession: [],
      adoration: []
    },
    Friday: {
      mass: ["8:00 AM"],
      confession: [],
      adoration: []
    },
    Saturday: {
      mass: [],
      confession: ["8:00 AM - 9:00 AM"],
      adoration: []
    },
    Sunday: {
      mass: ["4:00 PM - Vigil", "8:00 AM", "10:00 AM", "12:00 PM", "5:00 PM"],
      confession: [],
      adoration: []
    }
  }
},

{
  name: "St. Anthony of Padua",
  city: "Las Vegas",
  address: "6350 North Fort Apache Rd, Las Vegas, NV 89149",
  schedule: {
    Monday: {
      mass: ["9:00 AM", "6:00 PM"],
      confession: [],
      adoration: ["9:30 AM - 8:00 PM (in the chapel)"]
    },
    Tuesday: {
      mass: ["9:00 AM", "6:00 PM"],
      confession: [],
      adoration: ["9:30 AM - 8:00 PM (in the chapel)"]
    },
    Wednesday: {
      mass: ["9:00 AM", "6:00 PM"],
      confession: [],
      adoration: ["9:30 AM - 8:00 PM (in the chapel)"]
    },
    Thursday: {
      mass: ["9:00 AM", "6:00 PM"],
      confession: [],
      adoration: ["9:30 AM - 8:00 PM (in the chapel)"]
    },
    Friday: {
      mass: ["9:00 AM", "6:00 PM"],
      confession: ["4:00 PM - 5:30 PM"],
      adoration: ["9:30 AM - 8:00 PM (in the chapel)"]
    },
    Saturday: {
      mass: ["8:30 AM"],
      confession: ["9:00 AM - 11:00 AM"],
      adoration: []
    },
    Sunday: {
      mass: ["4:00 PM - Vigil", "6:00 AM - Quiet Mass", "8:00 AM", "10:00 AM", "12:00 PM", "4:00 PM"],
      confession: [],
      adoration: []
    }
  }
}

];
