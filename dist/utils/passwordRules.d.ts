type PasswordRulesAttributes = {
    /** Apple's password rules language; React passes this unknown lowercase attribute through to the DOM. */
    passwordrules: string;
};
/**
 * Builds the `passwordrules` attribute for a new-password input so password generators produce a value the
 * length limits accept. Spread the result onto the input; React's input types do not declare the attribute.
 */
declare function passwordRules(minLength: number, maxLength?: number): PasswordRulesAttributes;
export { passwordRules };
