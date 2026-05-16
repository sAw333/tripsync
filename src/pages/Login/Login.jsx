import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import styles from "./Login.module.scss";
import { useState } from "react";
import SignIn from "./SignIn";
import clsx from "clsx";

const Login = () => {
  const [tabIndex, setTabIndex] = useState(0);

  return (
    <div className={styles.loginContainer}>
      <Tabs
        className={clsx("react-tabs", styles.loginTabs)}
        selectedIndex={tabIndex}
        onSelect={(index) => setTabIndex(index)}
      >
        <TabList>
          <Tab>Sign In</Tab>
          <Tab>Sign Up</Tab>
        </TabList>
        <TabPanel>
          <SignIn />
        </TabPanel>
        <TabPanel>
          <SignIn />
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default Login;
