
const mongoose = require('mongoose');
require('dotenv').config();

const Resource = require('./models/Resource');

const resources = [
  {
    title: "Women's Legal Rights",
    category: 'Rights',
    description: 'Learn about equality, legal protection and fundamental rights available to women.'
  },
  {
    title: 'Protection Against Domestic Violence',
    category: 'Rights',
    description: 'Learn about legal protection and remedies under the Protection of Women from Domestic Violence Act, 2005.'
  },
  {
    title: 'Beti Bachao Beti Padhao',
    category: 'Schemes',
    description: 'A government initiative focused on the survival, protection and education of girl children.'
  },
  {
    title: 'Sukanya Samriddhi Yojana',
    category: 'Schemes',
    description: 'A small savings scheme for the future financial needs of a girl child.'
  },
  {
    title: 'Women Helpline',
    category: 'Helplines',
    description: 'Dial 181 for women-related assistance where the service is operational.'
  },
  {
    title: 'Emergency Response Support',
    category: 'Helplines',
    description: 'Dial 112 for emergency assistance anywhere in India.'
  },
  {
    title: 'National Commission for Women',
    category: 'Organizations',
    description: 'A statutory body that works to protect and promote the rights of women in India.'
  },
  {
    title: 'One Stop Centre',
    category: 'Organizations',
    description: 'Provides integrated support and assistance to women affected by violence.'
  }
];

async function seedResources() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Resource.insertMany(resources);

    console.log('8 sample resources added successfully!');

  } catch (error) {
    console.log('Error:', error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedResources();
