import React from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';
import { Button } from './ui/button';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setSearchedQuery } from '@/redux/jobSlice';

const category = [
    "Office Assistant",
    "Data Entry Operator",
    "Customer Support Executive",
    "Telecaller / Call Center Associate",
    "Receptionist / Front Desk Executive",
    "Sales Executive",
    "Marketing Staff / Field Sales",
    "Billing Assistant / Cashier",
    "Store Keeper / Inventory Assistant",
    "Computer Operator",
    "Tutor / Home Tuition Teacher",
    "Lab Assistant",
    "Pharmacy Assistant",
    "Hospital Reception / Ward Assistant",
    "Delivery Partner (Amazon / Swiggy / Zomato)",
    "DTP / Graphic Designer (basic)",
    "Bank Assistant / KYC Verification Executive",
    "BPO Associate",
    "Retail Sales Associate",
    "Loan / Banking Sales Officer",
    "Courier & Logistics Executive",
    "Typist / Documentation Assistant",
    "Customer Relationship Officer (CRO)",
    "Front Office Executive",
    "Office Boy / Peon",
    "Service Desk Support"
]

const CategoryCarousel = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const searchJobHandler = (query) => {
        dispatch(setSearchedQuery(query));
        navigate("/browse");
    }

    return (
        <div>
            <Carousel className="w-full max-w-5xl mx-auto my-16">
                <CarouselContent>
                    {
                        category.map((cat, index) => (
                            <CarouselItem key={index} className="basis-1/1 md:basis-1/2 lg:basis-1/3">
                                <Button onClick={()=>searchJobHandler(cat)} variant="outline" className="rounded-full w-full justify-center hover:bg-pink-50">
                                    {cat}
                                </Button>
                            </CarouselItem>
                        ))
                    }
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
            </Carousel>
        </div>
    )
}

export default CategoryCarousel