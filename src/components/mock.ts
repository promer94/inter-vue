export interface DataItem {
    id: number;
    name: string;
    email: string;
    phone: string;
    address: string;
}

// tab1
export const tab1 = [
    {
        id: 1,
        name: "John Doe",
        email: "john.doe@example.com",
        phone: "1234567890",
        address: "123 Main St, Anytown, USA",
    },
    {
        id: 2,
        name: "Jane Doe",
        email: "jane.doe@example.com",
        phone: "0987654321",
        address: "456 Main St, Anytown, USA",
    },
    {
        id: 3,
        name: "Jim Doe",
        email: "jim.doe@example.com",
        phone: "1111111111",
        address: "789 Main St, Anytown, USA",
    },
]
export const tab2 =[
    {
        id: 4,
        name: "Jill Doe",
        email: "jill.doe@example.com",
        phone: "2222222222",
        address: "101 Main St, Anytown, USA",
    },
    {
        id: 5,
        name: "Jack Doe",
        email: "jack.doe@example.com",
        phone: "3333333333",
        address: "123 Main St, Anytown, USA",
    },
    {
        id: 6,
        name: "Jill Doe",
        email: "jill.doe@example.com",
        phone: "2222222222",
        address: "101 Main St, Anytown, USA",
    },
]

// tab3
export const tab3 =[
    {
        id: 7,
        name: "Jack Doe",
        email: "jack.doe@example.com",
        phone: "3333333333",
        address: "123 Main St, Anytown, USA",
    },
    {
        id: 8,
        name: "Jill Doe",
        email: "jill.doe@example.com",
        phone: "2222222222",
        address: "101 Main St, Anytown, USA",
    },
    {
        id: 9,
        name: "Jack Doe",
        email: "jack.doe@example.com",
        phone: "3333333333",
        address: "123 Main St, Anytown, USA",
    },
]


const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
const randomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

export const request = (tabNumber: number) => {
  console.log(`Requesting data for tab ${tabNumber}`);
  const shouldFail = Math.random() < 0.5; // 20% chance to fail
  return sleep(randomInt(500, 1500)).then(() => {
    if (shouldFail) {
      return Promise.reject(new Error(`Failed to load data for tab ${tabNumber}`));
    }
    switch (tabNumber) {
      case 0:
        return Promise.resolve(tab1);
      case 1:
        return Promise.resolve(tab2);
      case 2:
        return Promise.resolve(tab3);
      default:
        return Promise.reject(new Error('Invalid tab number'));
    }
  });
}
    