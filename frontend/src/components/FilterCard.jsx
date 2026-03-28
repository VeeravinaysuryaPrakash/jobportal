import React, { useEffect, useState } from 'react'
import { RadioGroup, RadioGroupItem } from './ui/radio-group'
import { Label } from './ui/label'
import { useDispatch } from 'react-redux'
import { setSearchedQuery } from '@/redux/jobSlice'
import { useI18n } from '@/i18n/useI18n'

const fitlerData = [
    {
        fitlerType: "Location",
        array: ["Delhi NCR", "Bangalore", "Hyderabad", "Pune", "Mumbai"]
    },
    {
        fitlerType: "Roles",
        array: [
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
    },
    {
        fitlerType: "Salary",
        array: ["0-40k", "42-1lakh", "1lakh to 5lakh"]
    },
]

const FilterCard = () => {
    const [selectedValue, setSelectedValue] = useState('');
    const { t } = useI18n();
    const dispatch = useDispatch();
    const changeHandler = (value) => {
        setSelectedValue(value);
    }
    useEffect(()=>{
        dispatch(setSearchedQuery(selectedValue));
    },[selectedValue]);
    return (
        <div className='w-full bg-white p-3 rounded-md shadow-sm'>
            <h1 className='font-bold text-lg'>{t('filterJobs')}</h1>
            <hr className='mt-3' />
            <RadioGroup value={selectedValue} onValueChange={changeHandler}>
                {
                    fitlerData.map((data, index) => (
                        <div className='mt-4'>
                            <h1 className='font-bold text-lg'>{data.fitlerType === 'Roles' ? t('roles') : data.fitlerType}</h1>
                            {
                                data.array.map((item, idx) => {
                                    const itemId = `id${index}-${idx}`
                                    return (
                                        <div className='flex items-center space-x-2 my-2'>
                                            <RadioGroupItem value={item} id={itemId} />
                                            <Label htmlFor={itemId}>{item}</Label>
                                        </div>
                                    )
                                })
                            }
                        </div>
                    ))
                }
            </RadioGroup>
        </div>
    )
}

export default FilterCard
