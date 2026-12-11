#!/usr/bin/env bash
# Deploys DropSafe from account 0 of DEMO_MNEMONIC (the "platform", which verifies payees) and writes
# the address and deploy block into web/.env.local. On `make fork` it also funds the demo accounts.
#   scripts/deploy-demo.sh            # network from DROPSAFE_NETWORK in web/.env.local (fork | aevum)
set -euo pipefail
cd "$(dirname "$0")/.."
ENV=web/.env.local
set -a; source "$ENV"; set +a

case "${DROPSAFE_NETWORK:-fork}" in
  fork) RPC=http://127.0.0.1:8555 ;;
  aevum) RPC=https://rpc-test.qday.info ;;
  *) echo "DROPSAFE_NETWORK must be fork or aevum" && exit 1 ;;
esac

KEY=$(cast wallet private-key --mnemonic "$DEMO_MNEMONIC" --mnemonic-index 0)
PLATFORM=$(cast wallet address --private-key "$KEY")
BUYER=$(cast wallet address --mnemonic "$DEMO_MNEMONIC" --mnemonic-index 1)

if [ "$DROPSAFE_NETWORK" = fork ]; then
  cast rpc anvil_setBalance "$PLATFORM" 0x56BC75E2D63100000 --rpc-url "$RPC" > /dev/null
  make -s deal TO="$BUYER" AMOUNT=20 > /dev/null
  echo "Funded platform with gas and the buyer with 20 tUSD8 (fork only)."
else
  echo "Platform $PLATFORM needs tQDAY for gas, buyer $BUYER needs tUSD8 (faucet)."
fi

OUT=$(cd contracts && forge script script/Deploy.s.sol --rpc-url "$RPC" --broadcast --legacy --private-key "$KEY" 2>&1)
ADDR=$(echo "$OUT" | awk '/DropSafe /{print $2}' | tail -1)
[ -n "$ADDR" ] || { echo "$OUT" | tail -20; exit 1; }
BLOCK=$(cast receipt "$(jq -r '.receipts[0].transactionHash' contracts/broadcast/Deploy.s.sol/"$(cast chain-id --rpc-url "$RPC")"/run-latest.json)" blockNumber --rpc-url "$RPC")

sed -i.bak -e "s/^DROPSAFE_ADDRESS=.*/DROPSAFE_ADDRESS=$ADDR/" -e "s/^DROPSAFE_DEPLOY_BLOCK=.*/DROPSAFE_DEPLOY_BLOCK=$BLOCK/" "$ENV" && rm -f "$ENV.bak"
echo "DropSafe $ADDR at block $BLOCK on $DROPSAFE_NETWORK. Written to $ENV."
