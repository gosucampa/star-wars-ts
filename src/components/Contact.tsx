import { useEffect, useState} from "react";
import {baseUrl, periodMonth} from "../utils/constants.ts";

import ErrorPage from "./ErrorPage.tsx";
import {useValidHero} from "../hooks/customHooks.ts";


const Contact = () => {
    const [planets, setPlanets] = useState<string[]>(() => {
        const planets = JSON.parse(localStorage.getItem('planets')!);
        if (planets && (Date.now() - planets.timestamp < periodMonth)) {
            return planets.payload;
        } else {
            return ['wait...']
        }
    });

    const {isHeroValid} = useValidHero()

    useEffect(() => {
        const getPlanets = async () => {
            const res = await fetch(`${baseUrl}/v1/planets/`)
            const data: {name: string}[] = await res.json()
            const planets = data.map(item => item.name).sort();
            setPlanets(planets);
            localStorage.setItem('planets', JSON.stringify({
                payload: planets,
                timestamp: Date.now()
            }));
        }

        if (planets.length === 1) {
            getPlanets().then(() => console.log('Planets were loaded'))
        }
        return () => console.log('Contact components unmounted');
    }, [planets.length])


    return isHeroValid ? (
        <form className="w-4/5 rounded-[5px] mx-auto p-5 my-2" onSubmit={(e) => {
            e.preventDefault();
        }}>
            <label className="flex flex-col text-main">First Name
                <input className="w-full p-3 border border-main rounded-md mt-1.5 mb-4 bg-gray-700/60 text-main/70"
                       type="text" name="firstname" placeholder="Your name.."/>
            </label>
            <label className="flex flex-col text-main">Last Name
                <input className="p-3 border border-main rounded-md mt-1.5 mb-4 bg-gray-700/60 text-main/70"
                       type="text" name="lastname" placeholder="Your last name.."/>
            </label>
            <label className="flex flex-col text-main">Planet
                <select
                    className="p-3 border border-main rounded-md mt-1.5 mb-4 bg-gray-700/60 text-main/70 cursor-pointer"
                    name="planet">
                    <option>Choose planet...</option>
                    {planets.map(item => <option value={item} key={item}>{item}</option>)}
                </select>
            </label>

            <label className="flex flex-col text-main ">Subject
                <textarea
                    className="p-3 border border-main rounded-md mt-1.5 mb-4 bg-gray-700/60 h-32"
                    name="subject" placeholder="Write something.."
                ></textarea>
            </label>
            <button className="self-start py-3 px-10 cursor-pointer
            bg-danger text-main border border-main rounded-md text-center hover:bg-red-500 hover:text-white"
                    type="submit">Submit
            </button>
        </form>
    ): <ErrorPage/>
}


export default Contact;