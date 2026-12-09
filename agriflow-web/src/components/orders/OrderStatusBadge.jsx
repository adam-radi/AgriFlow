import { Badge } from "../common";
import { useTranslation } from "../../i18n/I18nContext";

const STATUS_MAP = {
    pending: { variant: "warning", label: "common.orderStatusPending" },
    confirmed: { variant: "info", label: "common.orderStatusConfirmed" },
    processing: { variant: "primary", label: "common.orderStatusProcessing" },
    preparing: { variant: "primary", label: "common.orderStatusProcessing" },
    harvesting: { variant: "secondary", label: "common.orderStatusProcessing" },
    ready_for_delivery: { variant: "info", label: "common.orderStatusInDelivery" },
    in_delivery: { variant: "info", label: "common.orderStatusInDelivery" },
    delivering: { variant: "info", label: "common.orderStatusInDelivery" },
    delivered: { variant: "success", label: "common.orderStatusDelivered" },
    completed: { variant: "success", label: "common.orderStatusDelivered" },
    cancelled: { variant: "danger", label: "common.orderStatusCancelled" },
};

/**
 * OrderStatusBadge — Badge de statut normalisé pour l'écosystème AgriFlow
 */
export default function OrderStatusBadge({ status, size = "sm" }) {
    const { t } = useTranslation();
    const normalized = (status || "").toLowerCase();
    const config = STATUS_MAP[normalized] || { variant: "neutral", label: status || t("common.notSpecified") };

    return (
        <Badge variant={config.variant} size={size}>
            {t(config.label)}
        </Badge>
    );
}
