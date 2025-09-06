//npm run build:file -- src/type_enum.ts
var DesignColor;
(function (DesignColor) {
    DesignColor["white"] = "#FFFF";
    DesignColor["black"] = "#0000";
})(DesignColor || (DesignColor = {}));
console.log(DesignColor.black);
var StatusPermission;
(function (StatusPermission) {
    StatusPermission[StatusPermission["ADMIN"] = 0] = "ADMIN";
    StatusPermission[StatusPermission["USER"] = 1] = "USER";
    StatusPermission[StatusPermission["SUPPORT"] = 2] = "SUPPORT";
})(StatusPermission || (StatusPermission = {}));
console.log(StatusPermission.ADMIN);
