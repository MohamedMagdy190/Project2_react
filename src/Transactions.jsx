import { FaCaretRight } from 'react-icons/fa';
import Person1 from "./assets/Person1.jpg";
import Person2 from "./assets/Person2.jpg";
import Logo2 from "./assets/Logo2.jpg";
import Person9 from "./assets/Person9.jpg";
import Logo14 from "./assets/Logo14.jpg";
export default function Transactions() {
    const data = [
        {
            name: 'Emma Richardson',
            date: '19 Aug 2024',
            amount: '+$75.50',
            positive: true,
            image: Person1,
        },
        {
            name: 'Savory Bites Bistro',
            date: '19 Aug 2024',
            amount: '-$55.50',
            positive: false,
            image: Logo2,
        },
        {
            name: 'Daniel Carter',
            date: '18 Aug 2024',
            amount: '-$42.30',
            positive: false,
            image: Person9,
        },
        {
            name: 'Sun Park',
            date: '17 Aug 2024',
            amount: '+$120.00',
            positive: true,
            image: Person2
        },
        {
            name: 'Urban Services Hub',
            date: '17 Aug 2024',
            amount: '-$65.00',
            positive: false,
            image: Logo14,
        },
    ];

    return (
        <div className="flex flex-col gap-5 w-full lg:w-160 bg-white p-6 md:p-8 rounded-2xl">

            <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-lg">Transactions</h2>
                <p className="flex items-center gap-2 text-gray-500 cursor-pointer">
                    View All
                    <FaCaretRight />
                </p>
            </div>

            <div className="flex flex-col divide-y divide-gray-100">
                {data.map((item, index) => (
                    <div
                        key={index}
                        className="flex items-center justify-between py-4"
                    >

                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>


                            <div>
                                <p className="font-medium text-sm">
                                    {item.name}
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-col items-end">
                            <p
                                className={`text-sm font-semibold ${item.positive ? 'text-[#277C78]' : 'text-dark'}`}>
                            </p>
                                {item.amount}
                            <p className="text-xs text-gray-400 mt-1">
                                {item.date}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
