

const WISHLIST_USER_KEY = "eventmap_citizen_email";

export function getWishlistEmail(): string {
    let email = localStorage.getItem(WISHLIST_USER_KEY);

    if (!email) {
        email =
            window
                .prompt("Enter your temporary citizen email:")
                ?.trim()
                .toLowerCase() || "";

        if (email) {
            localStorage.setItem(WISHLIST_USER_KEY, email);
        }
    }

    return email;
}

export function setWishlistEmail(email: string): void {
    localStorage.setItem(
        WISHLIST_USER_KEY,
        email.trim().toLowerCase()
    );
}
