import healthcarevideo from './healthcarevideo.mp4'
import arrow_icon from './arrow_icon.svg'
import healthbotlogo from './healthbotlogo.png'
import robot from './robot.jpg'
import healthbotvideo from './healthbotvideo.mp4'
import ai_application from './ai_application.png'
import answer from './answer.png'
import customer_agent from './customer_agent.png'
import prevention from './prevention.png'
import question from './question.png'
import risk from './risk.png'
import telephone_support from './telephone_support.png'
import Pradeepkumar from './Pradeepkumar.jpg'
import Introductionhb from './Introductionhb.png'
import vision from './vision.png'
import technologybehind from './technologybehind.png'
import aiengineers1 from './aiengineers1.jpeg'
import aiengineers2 from './aiengineers2.avif'
import aiengineers3 from './aiengineers3.png'
import backgroundimage from './backgroundimage.jpg'
import backgroundimage10 from './backgroundimage10.jpg'
import backgroundimage11 from './backgroundimage11.jpg'
import backgroundimage13 from './backgroundimage13.jpg'
import malaria from './malaria.jpg' 
import diabetes from './diabetes.jpg'
import covid19 from './covid19.jpg'
import influenza from './influenza.jpg'
import highbp from './highbp.jpg'
import tuberculosis from './tuberculosis.jpg'
import asthama from './asthama.jpg'
import cancer from './cancer.jpg'
import measles from './measles.jpg'
import hepatitisb from './hepatitisb.jpg'

export const assets = {
    healthcarevideo,
    arrow_icon,
    healthbotlogo,
    robot,
    healthbotvideo,
    ai_application,
    answer,
    customer_agent,
    prevention,
    question,
    risk,
    telephone_support,
    Pradeepkumar,
    Introductionhb,
    vision,
    technologybehind,
    aiengineers1,
    aiengineers2,
    aiengineers3,
    backgroundimage,
    backgroundimage10,
    backgroundimage11,
    backgroundimage13,
    malaria,
    diabetes,
    covid19,
    influenza,
    highbp,
    tuberculosis,
    asthama,
    cancer,
    measles,
    hepatitisb
}

export const cardsData = [
    {
    img: telephone_support,
    title: "Instant Information",
    description: "Accurate details about disease and symptoms. Get fast answers anytime you need. Helps you identify early warning signs quickly."
},

{
    img: prevention,
    title: "Preventive Tips",
    description: "Learn how to stay healthy and prevent illness. Includes daily habits and lifestyle tips. Helps you avoid common diseases effectively."
},

{
    img: risk,
    title: "Vaccination Alerts",
    description: "Receive timely reminders for vaccines. Ensures you and your family are protected. Covers all essential vaccines for children and adults."
},

{
    img: customer_agent,
    title: "Multi-language Support",
    description: "Chat in the language you are comfortable with. Makes health guidance easier to understand. Supports local languages for wider accessibility."
}

]


// Sample data
export const diseasesData = [
  {
    id: 1,
    name: "Malaria",
    type: "Infectious Disease",
    image: malaria,
    symptoms: [
      "High fever with chills and sweating",
      "Headaches and muscle pain",
      "Nausea and vomiting",
      "Fatigue and weakness",
      "Anemia in severe cases"
    ],
    causes:
      "Malaria is caused by Plasmodium parasites, which are transmitted through the bite of infected Anopheles mosquitoes.",
    prevention:
      "Use mosquito nets, insect repellents, wear protective clothing, and avoid stagnant water where mosquitoes breed.",
    treatment:
      "Antimalarial medications such as chloroquine, artemisinin-based combination therapy (ACT), or quinine are prescribed depending on resistance patterns.",
    vaccination:
      "A malaria vaccine (RTS,S/AS01) is available in some regions to reduce infection risk."
  },
  {
    id: 2,
    name: "Diabetes",
    type: "Chronic Lifestyle Disease",
    image: diabetes,
    symptoms: [
      "Frequent urination (especially at night)",
      "Excessive thirst and hunger",
      "Unexplained weight loss",
      "Slow wound healing",
      "Blurred vision"
    ],
    causes:
      "Diabetes occurs due to either insufficient insulin production (Type 1) or the body’s inability to use insulin effectively (Type 2). Lifestyle, genetics, and obesity play major roles.",
    prevention:
      "Maintain a healthy weight, exercise regularly, eat a balanced diet low in sugar, and avoid smoking and alcohol.",
    treatment:
      "Type 1 requires lifelong insulin injections. Type 2 can be managed through oral medications, lifestyle changes, and sometimes insulin therapy.",
    vaccination: null
  },
  {
    id: 3,
    name: "COVID-19",
    type: "Viral Infectious Disease",
    image: covid19,
    symptoms: [
      "Fever and chills",
      "Dry cough and sore throat",
      "Loss of taste or smell",
      "Difficulty breathing",
      "Fatigue and muscle aches"
    ],
    causes:
      "COVID-19 is caused by the SARS-CoV-2 virus, which spreads primarily through respiratory droplets and airborne particles.",
    prevention:
      "Wear masks in crowded places, practice social distancing, wash hands frequently, and ensure proper ventilation indoors.",
    treatment:
      "Mild cases can be treated with rest, fluids, and over-the-counter medications. Severe cases may require hospitalization, oxygen therapy, and antiviral drugs.",
    vaccination:
      "Multiple vaccines (Pfizer, Moderna, Covishield, etc.) are available and strongly recommended to reduce severity and transmission."
  }, 

  {
  id: 4,
  name: "Influenza (Flu)",
  type: "Viral Infectious Disease",
  image: influenza,
  symptoms: [
    "Sudden onset of fever",
    "Runny or stuffy nose",
    "Dry cough and sore throat",
    "Body aches and fatigue",
    "Headaches and chills"
  ],
  causes:
    "Influenza is caused by influenza viruses (types A, B, and C) that spread through respiratory droplets when an infected person coughs, sneezes, or talks.",
  prevention:
    "Get annual flu vaccinations, wash hands frequently, avoid close contact with infected individuals, and maintain strong immunity through a healthy lifestyle.",
  treatment:
    "Most cases improve with rest, fluids, and over-the-counter medications. Antiviral drugs like oseltamivir may be prescribed in severe cases or for high-risk patients.",
  vaccination:
    "Seasonal influenza vaccines are available and recommended annually."
},

{
  id: 5,
  name: "Hypertension (High Blood Pressure)",
  type: "Chronic Lifestyle Disease",
  image: highbp,
  symptoms: [
    "Often no noticeable symptoms (silent condition)",
    "Severe headaches in advanced cases",
    "Shortness of breath",
    "Nosebleeds",
    "Vision problems or chest pain in severe hypertension"
  ],
  causes:
    "Hypertension is commonly caused by unhealthy diet, obesity, high salt intake, lack of exercise, smoking, stress, and genetic predisposition.",
  prevention:
    "Adopt a healthy lifestyle: reduce salt intake, maintain ideal weight, exercise regularly, avoid alcohol and smoking, and manage stress effectively.",
  treatment:
    "Treated with lifestyle modifications and medications like diuretics, beta-blockers, ACE inhibitors, or calcium channel blockers depending on severity.",
  vaccination: null
},

{
  id: 6,
  name: "Tuberculosis (TB)",
  type: "Bacterial Infectious Disease",
  image: tuberculosis,
  symptoms: [
    "Persistent cough lasting more than 2 weeks",
    "Coughing up blood or sputum",
    "Chest pain during breathing or coughing",
    "Unexplained weight loss",
    "Night sweats and fever"
  ],
  causes:
    "Tuberculosis is caused by Mycobacterium tuberculosis bacteria, transmitted through airborne droplets when an infected person coughs or sneezes.",
  prevention:
    "Ensure proper ventilation, wear masks in high-risk areas, screen and treat latent infections, and maintain strong immunity.",
  treatment:
    "Treated with a strict 6–9 month course of antibiotics (isoniazid, rifampicin, ethambutol, pyrazinamide). Adherence to the full regimen is crucial to prevent drug resistance.",
  vaccination:
    "The BCG (Bacille Calmette–Guérin) vaccine offers partial protection, especially for children."
},

{
  id: 7,
  name: "Asthma",
  type: "Chronic Respiratory Condition",
  image: asthama,
  symptoms: [
    "Wheezing or whistling sound during breathing",
    "Shortness of breath",
    "Tightness in the chest",
    "Coughing, especially at night or early morning",
    "Frequent respiratory infections"
  ],
  causes:
    "Asthma is triggered by genetic and environmental factors including allergens (dust, pollen, animal dander), respiratory infections, cold air, exercise, and air pollution.",
  prevention:
    "Avoid exposure to allergens and smoke, use air purifiers, take preventive medications, and maintain good indoor air quality.",
  treatment:
    "Managed with inhaled bronchodilators for quick relief and inhaled corticosteroids for long-term control. Severe cases may require oral medications or biologic therapy.",
  vaccination: null
},

{
  id: 8,
  name: "hepatitisb",
  type: "Parasitic Infectious Disease",
  image: hepatitisb,
  symptoms: [
    "High fever with chills and sweating",
    "Headaches and muscle pain",
    "Nausea and vomiting",
    "Fatigue and weakness",
    "Anemia and jaundice in severe cases"
  ],
  causes:
    "Malaria is caused by Plasmodium parasites transmitted through the bite of infected female Anopheles mosquitoes.",
  prevention:
    "Use mosquito nets, apply insect repellent, wear protective clothing, and eliminate stagnant water where mosquitoes breed.",
  treatment:
    "Treated with antimalarial medications such as chloroquine, artemisinin-based combination therapies (ACTs), or quinine depending on the parasite species and drug resistance.",
  vaccination:
    "A malaria vaccine (RTS,S/AS01) is available in some regions to reduce infection risk."
},

    {
  id: 9,
  name: "Cancer",
  type: "Chronic Non-Communicable Disease",
  image: cancer,
  symptoms: [
    "Unexplained weight loss",
    "Persistent fatigue",
    "Lumps or swelling in body parts",
    "Abnormal bleeding or bruising",
    "Chronic pain or changes in skin/moles"
  ],
  causes:
    "Cancer occurs when cells in the body grow uncontrollably due to genetic mutations. Risk factors include smoking, poor diet, exposure to radiation/chemicals, family history, and infections like HPV.",
  prevention:
    "Avoid tobacco and excessive alcohol, maintain a healthy diet, exercise regularly, get vaccinated against HPV and Hepatitis B, and undergo regular cancer screenings.",
  treatment:
    "Treatment depends on cancer type and stage: surgery, chemotherapy, radiation therapy, immunotherapy, and targeted drug therapy are common approaches.",
  vaccination:
    "HPV vaccine helps prevent cervical cancer, and Hepatitis B vaccine reduces risk of liver cancer."
},
  
{
  id: 10,
  name: "Measles",
  type: "Chronic Non-Communicable Disease",
  image: measles,
  symptoms: [
    "Unexplained weight loss",
    "Persistent fatigue",
    "Lumps or swelling in body parts",
    "Abnormal bleeding or bruising",
    "Chronic pain or changes in skin/moles"
  ],
  causes:
    "Cancer occurs when cells in the body grow uncontrollably due to genetic mutations. Risk factors include smoking, poor diet, exposure to radiation/chemicals, family history, and infections like HPV.",
  prevention:
    "Avoid tobacco and excessive alcohol, maintain a healthy diet, exercise regularly, get vaccinated against HPV and Hepatitis B, and undergo regular cancer screenings.",
  treatment:
    "Treatment depends on cancer type and stage: surgery, chemotherapy, radiation therapy, immunotherapy, and targeted drug therapy are common approaches.",
  vaccination:
    "HPV vaccine helps prevent cervical cancer, and Hepatitis B vaccine reduces risk of liver cancer."
}

];




// export const healthTipsData = [
//   {
//     id: 1,
//     title: "Drink Water Regularly",
//     description: "Stay hydrated to keep your body healthy and improve digestion.",
//     type: "Daily Tip"
//   },
//   {
//     id: 2,
//     title: "Exercise 30 Minutes",
//     description: "Daily exercise improves immunity and mental health.",
//     type: "Daily Tip"
//   },
//   {
//     id: 3,
//     title: "Flu Season Alert",
//     description: "Get vaccinated and avoid crowded areas during flu season.",
//     type: "Seasonal Tip"
//   },
//   {
//     id: 4,
//     title: "Eat a Balanced Diet",
//     description: "Incorporate fruits, vegetables, lean proteins, and whole grains for overall well-being.",
//     type: "Daily Tip"
//   },
//   {
//     id: 5,
//     title: "Get Enough Sleep",
//     description: "Aim for 7-9 hours of quality sleep per night to boost energy and recovery.",
//     type: "Daily Tip"
//   },
//   {
//     id: 6,
//     title: "Practice Mindfulness",
//     description: "Engage in meditation or deep breathing to reduce stress and improve mental clarity.",
//     type: "Daily Tip"
//   },
//   {
//     id: 7,
//     title: "Wash Your Hands Frequently",
//     description: "Prevent the spread of germs, especially before eating and after using the restroom.",
//     type: "Daily Tip"
//   },
//   {
//     id: 8,
//     title: "Protect Your Skin from Sun",
//     description: "Use sunscreen and wear protective clothing to prevent sun damage and skin cancer.",
//     type: "Seasonal Tip"
//   },
//   {
//     id: 9,
//     title: "Stay Active in Winter",
//     description: "Find indoor activities or dress warmly for outdoor exercise during colder months.",
//     type: "Seasonal Tip"
//   },
//   {
//     id: 10,
//     title: "Limit Processed Foods",
//     description: "Reduce intake of sugary drinks and processed snacks for better long-term health.",
//     type: "Daily Tip"
//   }
// ];

export const healthTipsData = [
  {
    id: 1,
    title: "Drink Water Regularly",
    description: "Staying adequately hydrated is crucial for numerous bodily functions. Regular water intake helps regulate body temperature, lubricate joints, prevent infections, deliver nutrients to cells, and keep organs functioning properly. It also significantly aids in digestion and nutrient absorption, and can help prevent constipation.",
    type: "Daily Tip"
  },
  {
    id: 2,
    title: "Exercise 30 Minutes",
    description: "Engaging in moderate physical activity for at least 30 minutes most days of the week offers profound benefits. It significantly boosts your immune system, making you more resilient to illnesses. Beyond physical health, regular exercise is a powerful stress reliever and enhances mental clarity, mood, and cognitive function.",
    type: "Daily Tip"
  },
  {
    id: 3,
    title: "Flu Season Alert",
    description: "During flu season, typically autumn and winter, it's vital to take proactive measures to protect yourself and others. Getting an annual flu vaccination is your best defense against the virus and can significantly reduce the severity of illness if you do get infected. Additionally, practice good hygiene, such as frequent hand washing.",
    type: "Seasonal Tip"
  },
  {
    id: 4,
    title: "Eat a Balanced Diet",
    description: "A well-balanced diet is the cornerstone of good health. Ensure your meals are rich in a variety of fruits and vegetables, which provide essential vitamins, minerals, and antioxidants. Include lean proteins like chicken, fish, beans, and tofu for muscle repair and growth, and choose whole grains such as oats, brown rice, and whole wheat bread for sustained energy and fiber. ",
    type: "Daily Tip"
  },
  {
    id: 5,
    title: "Get Enough Sleep",
    description: "Quality sleep is not a luxury, but a fundamental necessity for both physical and mental health. Adults should aim for 7-9 hours of uninterrupted sleep per night. Adequate rest allows your body to repair itself, consolidate memories, and regulate hormones. Chronic sleep deprivation can impair cognitive function, weaken your immune system,.",
    type: "Daily Tip"
  },
  {
    id: 6,
    title: "Practice Mindfulness",
    description: "Incorporating mindfulness into your daily routine can significantly improve your mental and emotional well-being. This involves focusing on the present moment, observing your thoughts and feelings without judgment. Techniques like meditation, deep breathing exercises, and mindful walking can reduce stress, alleviate anxiety, and enhance overall mental clarity.",
    type: "Daily Tip"
  },
  {
    id: 7,
    title: "Wash Your Hands Frequently",
    description: "Hand hygiene is one of the simplest yet most effective ways to prevent the spread of infectious diseases. Regularly washing your hands with soap and water for at least 20 seconds, especially after using the restroom, before preparing or eating food, and after coughing or sneezing, eliminates germs and viruses. This practice is crucial in preventing common colds.",
    type: "Daily Tip"
  },
  {
    id: 8,
    title: "Protect Your Skin from Sun",
    description: "Sun protection is essential year-round, not just in summer. Excessive exposure to ultraviolet (UV) radiation from the sun can lead to sunburn, premature skin aging, and significantly increase the risk of skin cancer. Always use a broad-spectrum sunscreen with an SPF of 30 or higher, even on cloudy days. Additionally.",
    type: "Seasonal Tip"
  },
  {
    id: 9,
    title: "Stay Active in Winter",
    description: "The colder months can make it challenging to maintain physical activity, but it's important for both physical and mental health. If outdoor conditions are too harsh, explore indoor exercise options like gym workouts, home exercise videos, swimming, or indoor sports. If you prefer to be outdoors, dress in layers to stay warm and visible. ",
    type: "Seasonal Tip"
  },
  {
    id: 10,
    title: "Limit Processed Foods",
    description: "Minimizing your intake of highly processed foods and sugary drinks is a key step towards better long-term health. These items are often high in unhealthy fats, added sugars, sodium, and artificial ingredients, offering little nutritional value. Regular consumption can contribute to weight gain, inflammation, chronic diseases like diabetes and heart disease.",
    type: "Daily Tip"
  }
];
