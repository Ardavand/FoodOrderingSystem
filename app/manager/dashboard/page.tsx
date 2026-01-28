import React from 'react';

const DashboardPage = () => {
    return (
       <main className=" bg-[#FDFEFE] text-[#34495E]"> 
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
            <div className="flex items-center justify-center">
                <img alt="Burger wrapped in Bite Burger paper" className="w-full h-full object-cover" height="300" src="https://www.foodandwine.com/thmb/XE8ubzwObCIgMw7qJ9CsqUZocNM=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/MSG-Smash-Burger-FT-RECIPE0124-d9682401f3554ef683e24311abdf342b.jpg" width="300"/>
            </div>
            <div className="flex items-center justify-center bg-[#C0392B] text-black p-4">
                <div>
                    <img alt="Bite Burger logo" className="mb-4" height="50" src="https://cdn.dribbble.com/users/5213583/screenshots/11638285/media/306d2102bd3fca20a799e22cb096483c.jpg?resize=1000x750&vertical=center" width="80"/>
                    <h1 className="text-4xl mb-2">
                        BURGER PALACE IS THE REAL DEAL!
                    </h1>
                    <p className="text-lg">
                        Where Every Mouthful is a Celebration of Culinary Mastery
                    </p>
                    <p className="text-sm mt-2">
                        FRESH &amp; TASTY
                    </p>
                </div>
            </div>
            <div className="flex items-center justify-center">
                 <img alt="Burger with cheese" className="w-full h-full object-cover" height="300" src="https://www.tasteofhome.com/wp-content/uploads/2018/01/Grilled-Pork-Burgers_EXPS_FT24_43741_ST_0329_1.jpg" width="300"/>
            </div>
            <div className="flex items-center justify-center">
                <img alt="Tote bag with Bite Burger logo" className="w-full h-full object-cover" height="300" src="https://cdn.dribbble.com/users/5213583/screenshots/11638285/media/306d2102bd3fca20a799e22cb096483c.jpg?resize=1000x750&vertical=center" width="300"/>
            </div>
            <div className="flex items-center justify-center">
                <img alt="Burger boxes with Bite Burger logo" className="w-full h-full object-cover" height="300" src="https://images.squarespace-cdn.com/content/v1/59026e9d6a4963fa779708ca/96c555f2-e748-4c71-ad71-6c7ccf2ab118/omar-ram-WgywKhUNgXk-unsplash.jpg?format=1500w" width="300"/>
            </div>
            <div className="flex items-center justify-center bg-[#27AE60] text-black p-4">
                <div>
                    <img alt="Bite Burger logo" className="mb-4" height="50" src="https://cdn.dribbble.com/users/5213583/screenshots/11638285/media/306d2102bd3fca20a799e22cb096483c.jpg?resize=1000x750&vertical=center" width="80"/>
                    <h1 className="text-4xl mb-2">MORE THAN JUST A BURGER</h1>
                    <p className="text-sm mt-2">FRESH &amp; TASTY</p>
                </div>
            </div>
          </div>
       </main>
    );
};

export default DashboardPage;