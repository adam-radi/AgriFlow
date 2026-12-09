import { Badge } from "../common";
import { useTranslation } from "../../i18n/I18nContext";

const STATUS_CONFIG = {
    not_submitted: {
        label: "verification.notSubmitted",
        variant: "neutral",
        icon: "⚪",
        desc: "verification.notSubmittedDesc",
    },
    pending: {
        label: "verification.pending",
        variant: "warning",
        icon: "⏳",
        desc: "verification.pendingDesc",
    },
    under_review: {
        label: "verification.pending",
        variant: "info",
        icon: "🔍",
        desc: "verification.pendingDesc",
    },
    approved: {
        label: "verification.verified",
        variant: "success",
        icon: "✓",
        desc: "verification.verifiedDesc",
    },
    rejected: {
        label: "verification.rejected",
        variant: "danger",
        icon: "✕",
        desc: "verification.rejectedDesc",
    },
    additional_information_required: {
        label: "verification.infoRequired",
        variant: "warning",
        icon: "⚠",
        desc: "verification.infoRequiredDesc",
    },
};

export default function VerificationStatusBadge({ status = "not_submitted", className = "" }) {
    const { t } = useTranslation();
    const config = STATUS_CONFIG[status] || STATUS_CONFIG.not_submitted;

    return (
        <Badge
            variant={config.variant}
            className={`d-inline-flex align-items-center gap-1 px-2 py-1 ${className}`}
            title={t(config.desc)}
        >
            <span style={{ fontSize: "0.85em" }}>{config.icon}</span>
            <span>{t(config.label)}</span>
        </Badge>
    );
}

export { STATUS_CONFIG };
