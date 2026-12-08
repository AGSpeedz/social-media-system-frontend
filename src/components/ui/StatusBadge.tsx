
import type {
    InteractionType
} from "../../modules/interaction/types";

interface StatusBadgeProps {
    type: InteractionType;
}

export default function StatusBadge({
                                        type
                                    }: StatusBadgeProps) {

    return (
        <span className={`status-badge ${type.toLowerCase()}`}>
            {type}
        </span>
    );
}
