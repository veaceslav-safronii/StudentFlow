import { heroIconsMap } from '@/public/icons'

type BannerProps = {
    title?: string;
    description?: string;
    type?: "student" | "professor" | "admin" | "secretary" | "assistant";
    buttonText?: string;
    buttonUrl?: string;
};

export default function Banner({
    title = "Get Involved - Join a Club Today!",
    description = "Explore your interests and meet like-minded students by joining one of our many clubs. Whether you're into sports, arts, or academics, there's a club for you.",
    type = "student",
    buttonText = "Learn More",
    buttonUrl = "#"
}: BannerProps) {
    const RightArrowIconComponent = heroIconsMap["HiMiniArrowRight"];
    
    // Selectează imaginea și culorile în funcție de tip
    const getBannerStyles = () => {
        switch (type) {
            case "admin":
                return {
                    bgColor: "bg-[#2c3e50]/85",
                    textColor: "text-white",
                    secondaryColor: "text-gray-300",
                    buttonColor: "bg-[#e74c3c] hover:bg-[#c0392b]",
                    image: "url('./dashboard/banner/images/illustration.svg')"
                };
            case "professor":
                return {
                    bgColor: "bg-[#34495e]/85",
                    textColor: "text-white",
                    secondaryColor: "text-gray-300",
                    buttonColor: "bg-[#3498db] hover:bg-[#2980b9]",
                    image: "url('./dashboard/banner/images/illustration.svg')"
                };
            case "assistant":
                return {
                    bgColor: "bg-[#27ae60]/85",
                    textColor: "text-white",
                    secondaryColor: "text-gray-200",
                    buttonColor: "bg-[#2ecc71] hover:bg-[#27ae60]",
                    image: "url('./dashboard/banner/images/illustration.svg')"
                };
            case "secretary":
                return {
                    bgColor: "bg-[#8e44ad]/85",
                    textColor: "text-white",
                    secondaryColor: "text-gray-200",
                    buttonColor: "bg-[#9b59b6] hover:bg-[#8e44ad]",
                    image: "url('./dashboard/banner/images/illustration.svg')"
                };
            case "student":
            default:
                return {
                    bgColor: "bg-[#f4f4f4]/85",
                    textColor: "text-gray-800",
                    secondaryColor: "text-gray-600",
                    buttonColor: "bg-[#9C6FE4] hover:bg-[#9761ed]",
                    image: "url('./dashboard/banner/images/illustration.svg')"
                };
        }
    };
    
    const styles = getBannerStyles();
    
    return (
        <div className={`${styles.bgColor} rounded-sm px-6 py-3 shadow flex items-center justify-between`}>
            <div>
                <h2 className={`text-lg font-bold ${styles.textColor}`}>{title}</h2>
                <p className={`text-sm ${styles.secondaryColor} mt-1 max-w-xl`}>
                    {description}
                </p>
                <button 
                    className={`cursor-pointer mt-4 ${styles.buttonColor} text-md text-white py-2 px-4 rounded-br-xl rounded-tl-xl flex items-center justify-between`}
                    onClick={() => window.location.href = buttonUrl}
                >
                    <div>{buttonText}</div>
                    <div><RightArrowIconComponent className="ml-2 text-white w-5 h-5"/></div>
                </button>
            </div>
            <div className="w-70 h-40 bg-no-repeat"
                style={{ backgroundImage: styles.image }}
                aria-hidden="true">
            </div>
        </div>
    );
}