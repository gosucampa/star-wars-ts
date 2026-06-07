import {useEffect, useState} from "react";
import {baseUrl, periodMonth} from "../utils/constants.ts";

const AboutMe = () => {
    const [hero, setHero] = useState(() => {
        const hero = JSON.parse(localStorage.getItem('hero')!);
        if (hero && Date.now() - hero.timestamp < periodMonth) {
            return hero.payload;
        }

    });

    useEffect(() => {
            fetch(`${baseUrl}/v1/peoples/1`)
                .then(response => response.json())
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
                    localStorage.setItem('hero', JSON.stringify({
                        payload: info,
                        timestamp: Date.now()
                    }))
                })
                .catch(err => console.error("Error while requesting:", err));

    }, []);


    return (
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
    )

};

export default AboutMe;