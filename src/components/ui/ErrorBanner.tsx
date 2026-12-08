
import { AlertCircle } from "lucide-react";

interface ErrorBannerProps {
    message: string;
}

export default function ErrorBanner({
                                        message
                                    }: ErrorBannerProps) {

    if (!message) {
        return null;
    }

    return (
        <div className="error-banner" role="alert">
            <AlertCircle size={20} />
            <span>{message}</span>
        </div>
    );
}
