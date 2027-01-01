export default function CarouselItem({ data }) {
    return (
        <div className="flex flex-wrap md:flex-wrap lg:flex-nowrap flex-col-reverse lg:flex-row md:flex-col-reverse w-screen md:w-[85vw] lg:w-250 shrink-0 bg-(--primary-color) justify-between">
            <div
                className="flex flex-col justify-center md:gap-5 lg:gap-5 gap-2.5"
                style={{ padding: "20px" }}
            >
                <p className="text-[14px] opacity-50">{data.name_and_date}</p>
                <h1
                    className="font-semibold md:text-[2em]/[1em] lg:text-[3.5em]/[1em]"
                    style={{ marginBlock: "10px" }}
                >
                    {data.role}
                </h1>
                <div
                    className="border-b border-b-(--border-color) lg:text-[1em]/[1.5em] md:text-[1em]/[1.5em] text-[16px]/[20px]"
                    style={{ paddingBottom: "20px" }}
                >
                    {data.description}
                </div>
                <h2 className="stylish-title block">Highlights</h2>
                <div className="flex flex-wrap flex-row *:lg:text-[16px] *:md:text-[16px] *:text-[14px] *:w-[45%] gap-x-5 gap-y-3 md:gap-y-7 lg:gap-y-7">
                    {data.highlights.map((highlight) => (
                        <p key={highlight}>• {highlight}</p>
                    ))}
                </div>
            </div>
            <img
                className="object-cover md:w-full lg:w-92.5 h-25 md:h-50 lg:h-139.75"
                src={`/portfolio/experiences_images/${data.photo}`}
                alt={`${data.photo}`}
            />
        </div>
    );
}
