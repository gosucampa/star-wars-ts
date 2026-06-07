import Button from "./ui/Button.tsx";

const Footer = () => {
    return (
            <footer className="clear-both rounded-b-3xl bg-gray-700/60 h-20 grid grid-cols-9 items-center">
                <Button className="col-start-3">Send me email</Button>

                {/*<div className=" rounded-md px-3 cursor-pointer text-center col-start-3*/}
                {/*border border-main bg-danger hover:bg-red-500 hover:text-white ">Send me email</div>*/}
            </footer>
    );
};

export default Footer;