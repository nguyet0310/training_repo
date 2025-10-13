import test from "@lib/BaseTest";
import {loginData} from "../../data/login";

test.describe(
  "Verify Login Function",
  {tag: ["@prod", "@alpha", "@Smoke", "@vm2"]},
  () => {
    test(`GFE-T112 - Verify Login Page`, async ({loginPage}) => {
      await test.step(`Navigate to Application`, async () => {
        await loginPage.navigateToURL();
      });

      await loginPage.login({
        username: loginData.userTw1.email,
        password: loginData.userTw1.password,
        // verificationPoint: loginPage.AVARTAR_IMG,
      });
    });
  },
);
