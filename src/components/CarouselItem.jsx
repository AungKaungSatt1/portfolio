export default function CarouselItem({ data }) {
    return (
        <div className="flex w-[65vw] shrink-0 bg-(--primary-color) justify-between">
            <div
                className="flex flex-col justify-center gap-5"
                style={{ padding: "20px" }}
            >
                <p className="text-[14px] opacity-50">{data.name_and_date}</p>
                <h1
                    className="font-semibold text-[3.5em]/[1em]"
                    style={{ marginBlock: "10px" }}
                >
                    {data.role}
                </h1>
                <div
                    className="border-b border-b-(--border-color)"
                    style={{ paddingBottom: "20px" }}
                >
                    {data.description}
                </div>
                <h2 className="stylish-title block">Highlights</h2>
                <div className="flex flex-wrap flex-row *:text-[16px] *:w-[45%] gap-x-5 gap-y-7">
                    {data.highlights.map((highlight) => (
                        <p key={highlight}>• {highlight}</p>
                    ))}
                </div>
            </div>
            <img
                className="object-cover w-92.5 h-139.75"
                src={`/experiences_images/${data.photo}`}
                alt={`${data.photo}`}
            />
        </div>
    );
}
