import bcrypt


def hash_password(password: str) -> str:
    """
    Encripta una contraseña.
    """
    return bcrypt.hashpw(
        password.encode("utf-8"),
        bcrypt.gensalt()
    ).decode("utf-8")


def verificar_password(password: str, password_hash: str) -> bool:
    """
    Verifica una contraseña contra su hash.
    """
    return bcrypt.checkpw(
        password.encode("utf-8"),
        password_hash.encode("utf-8")
    )