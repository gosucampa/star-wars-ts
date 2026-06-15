import { useEffect, useState} from "react";
import {characters, periodMonth} from "../utils/constants.ts";
import ErrorPage from "./ErrorPage.tsx";
import {useValidHero} from "../hooks/customHooks.ts";

const AboutMe = () => {
    const {isHeroValid, heroId} = useValidHero();
    const [hero, setHero] = useState(() => {
        const hero = JSON.parse(localStorage.getItem(heroId)!);
        if (hero && Date.now() - hero.timestamp < periodMonth) {
            return hero.payload;
        }

    });

    useEffect(() => {
        if (isHeroValid && !hero) {
            fetch(characters[heroId].url)
                .then(res => res.json())
                .then(data => {
                    const info = {
                        Name: data.name,
                        Gender: data.gender,
                        'Birth Year': data.birth_year,
                        Height: data.height,
                        Mass: data.mass,
                        'Hair Color': data.hair_color,
                        'Eye Color': data.eye_color,
                        'Skin Color': data.skin_color,
                    }
                    setHero(info)
                    localStorage.setItem(heroId, JSON.stringify({
                        payload: info,
                        timestamp: Date.now()
                    }))
                })
        }
    }, [hero, heroId, isHeroValid]);


    return isHeroValid ? (
        <>
            {(!!hero) &&
                <div className="pt-10 text-3xl leading-14 text-justify ml-12 tracking-widest">
                    {Object.keys(hero).map(key => (
                        <p key={key}>{key}: {hero[key]}
                        </p>
                    ))}
                </div>
            }
        </>
    ) : <ErrorPage/>

};

export default AboutMe;