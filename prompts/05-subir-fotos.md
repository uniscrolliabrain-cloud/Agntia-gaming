# Subir fotos del móvil al servidor

En Termux. Eliges una foto cada vez y acabas con `0`. Te pregunta para qué personaje es.

```bash
termux-setup-storage; sleep 2; IFS=$'\n'; L=(); PS3="Numero de foto (0 para acabar): "; select F in $(ls -t /sdcard/DCIM/*/*.{jpg,png} /sdcard/Pictures/*/*.{jpg,png} /sdcard/Pictures/*.{jpg,png} /sdcard/Download/*.{jpg,png} 2>/dev/null | head -25); do [ -z "$F" ] && break; L+=("$F"); echo "Van ${#L[@]}"; done; read -p "¿De qué personaje? " N; N=$(echo "$N" | tr -cd 'a-zA-Z0-9-'); D=/srv/agntia-world/proyectos/estudio/referencias/$N; ssh agntia "mkdir -p $D" && scp "${L[@]}" "agntia:$D/"
```

Usa el atajo `agntia` de tu Termux. Si no lo tienes, cambia las dos veces que pone `agntia` por tu `usuario@servidor`.

## Packs y zips

Lo mismo para lo que bajes de internet. Los deja en `estudio/entrada`, listos para el archivero.

```bash
termux-setup-storage; sleep 2; IFS=$'\n'; L=(); PS3="Numero (0 para acabar): "; select F in $(ls -t /sdcard/Download/*.{zip,glb,7z,fbx,blend} 2>/dev/null | head -25); do [ -z "$F" ] && break; L+=("$F"); echo "Van ${#L[@]}"; done; read -p "¿De qué descarga? (kaykit-movimientos, quaternius-casa, mint…) " N; N=$(echo "$N" | tr -cd 'a-zA-Z0-9-'); D=/srv/agntia-world/proyectos/estudio/entrada/$N; ssh agntia "mkdir -p $D" && scp "${L[@]}" "agntia:$D/"
```
