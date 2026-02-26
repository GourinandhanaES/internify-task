import heroimg1 from '../assets/heroimg1.png';
import heroimg2 from '../assets/heroimg2.png';

export default function HeroImages() {
    return (
        <section className="hero-grid-bg py-10 px-6 md:px-16">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[2.5fr_1fr] gap-1">

                <div className="overflow-hidden rounded-[28px] h-[480px]">
                    <img
                        src={heroimg1}
                        alt="Internify platform preview"
                        className="w-full h-full object-cover"
                    />
                </div>

                <div className="overflow-hidden rounded-[28px] h-[480px]">
                    <img
                        src={heroimg2}
                        alt="Students working outdoors"
                        className="w-full h-full object-cover"
                    />
                </div>

            </div>
        </section>
    );
}
