import { defineStore } from 'pinia';

export const useAccountsStore = defineStore('accounts', {
    state: () => ({
        accounts: [
            {
                labels: [
                    {
                        text: "superuser",
                    },
                    {
                        text: "staff",
                    }
                ],
                type: "local",
                username: "admin",
                password: "123456"
            },
            {
                labels: [
                    {
                        text: "John Doe",
                    },
                    {
                        text: "staff",
                    }
                ],
                type: "ldap",
                username: "cn=John Doe,ou=Sales,dc=example,dc=com",
                password: null
            }
        ] as {
            labels: { text: string }[];
            type: string;
            username: string;
            password: string | null
        }[]
    }),
    getters: {
        getAccounts: (state) => Array.from(state.accounts),
    },
    actions: {
        addAccount(account: {
            labels: string;
            type: string;
            username: string;
            password: string | null
        }) {
            const newAccount = {
                labels: account.labels.split('; ').map(label => ({ text: label.trim() })),
                type: account.type,
                username: account.username,
                password: account.password
            };
            this.accounts.push(newAccount);
        },
        updateAccount(index: number, updatedAccount: {
            labels: string;
            type: string;
            username: string;
            password: string | null
        }) {
            const accountToUpdate = this.accounts[index];
            if (accountToUpdate) {
                accountToUpdate.labels = updatedAccount.labels.split('; ').map(label => ({ text: label.trim() }));
                accountToUpdate.type = updatedAccount.type;
                accountToUpdate.username = updatedAccount.username;
                accountToUpdate.password = updatedAccount.password;
            } else {
                console.warn(`Account at index ${index} not found.`);
                // create new account if index is out of bounds
                this.addAccount(updatedAccount);
            }
        },
        deleteAccount(index: number) {
            this.accounts.splice(index, 1);
        }
    },
    persist: true
})