// Example Move contract for testing the transaction simulator
// This is a simplified coin contract for demonstration purposes

module 0x1::SimpleCoin {
    use std::signer;
    use std::error;

    const E_NOT_ENOUGH_BALANCE: u64 = 1;
    const E_NOT_AUTHORIZED: u64 = 2;

    struct Coin has key {
        value: u64,
    }

    struct MintCapability has key {}

    public fun initialize(account: &signer) {
        move_to(account, MintCapability {});
    }

    public fun mint(account: &signer, amount: u64): Coin acquires MintCapability {
        assert!(exists<MintCapability>(signer::address_of(account)), error::permission_denied(E_NOT_AUTHORIZED));
        Coin { value: amount }
    }

    public fun transfer(from: &signer, to: address, amount: u64) acquires Coin {
        let Coin { value } = borrow_global_mut<Coin>(signer::address_of(from));
        assert!(value >= amount, error::invalid_argument(E_NOT_ENOUGH_BALANCE));
        value = value - amount;
        
        if (!exists<Coin>(to)) {
            move_to(&signer::create_account(to), Coin { value: amount });
        } else {
            let Coin { value: to_value } = borrow_global_mut<Coin>(to);
            *to_value = *to_value + amount;
        }
    }

    public fun balance(account: address): u64 acquires Coin {
        if (exists<Coin>(account)) {
            borrow_global<Coin>(account).value
        } else {
            0
        }
    }
}
