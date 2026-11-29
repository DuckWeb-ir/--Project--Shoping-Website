import { Star } from "lucide-react";

const RatingStars = ({ rating = 0  , size = 18}) => {
    const value = Math.max(0, Math.min(5, Number(rating) || 0));

    return (
        <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => {
                const fill = Math.max(0, Math.min(100, (value - star + 1) * 100));

                return (
                    <span key={star} className="relative">
                        <Star
                            size={size}
                            className="text-gray-300"
                        />

                        <span
                            className="absolute inset-0 overflow-hidden"
                            style={{ width: `${fill}%` }}
                        >
                            <Star
                                size={size}
                                className="fill-amber-400 text-amber-400 max-w-none"
                            />
                        </span>
                    </span>
                );
            })}
        </div>
    );
};

export default RatingStars;