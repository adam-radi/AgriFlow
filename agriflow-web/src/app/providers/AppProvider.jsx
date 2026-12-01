import store from "../store";
import { Provider } from "react-redux";
import { I18nProvider } from "../../i18n/I18nContext";

export const AppProvider = ({ children }) => {
    return (
        <Provider store={store}>
            <I18nProvider>{children}</I18nProvider>
        </Provider>
    );
};

export default AppProvider;

