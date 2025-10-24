import { useState } from 'react';
import AppLayout from '@/layouts/app-layout';
import { users } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { 
    Plus, 
    Search, 
    Eye, 
    Edit, 
    Trash2, 
    User,
    Mail,
    Shield,
    Calendar
} from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Users',
        href: users().url,
    },
];

// Mock data
const mockUsers = [
    {
        id: 1,
        name: 'John Doe',
        email: 'john@restaurant.com',
        role: 'Admin',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face',
        created_at: '2024-01-15',
    },
    {
        id: 2,
        name: 'Sarah Wilson',
        email: 'sarah@restaurant.com',
        role: 'Waiter',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face',
        created_at: '2024-01-20',
    },
    {
        id: 3,
        name: 'Mike Johnson',
        email: 'mike@restaurant.com',
        role: 'Chef',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face',
        created_at: '2024-02-01',
    },
    {
        id: 4,
        name: 'Emily Davis',
        email: 'emily@restaurant.com',
        role: 'Manager',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face',
        created_at: '2024-02-10',
    },
    {
        id: 5,
        name: 'Alex Brown',
        email: 'alex@restaurant.com',
        role: 'Waiter',
        avatar: null,
        created_at: '2024-02-15',
    },
];

const roleColors = {
    Admin: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300',
    Manager: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300',
    Chef: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300',
    Waiter: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300',
};

export default function Users() {
    const [usersList, setUsersList] = useState(mockUsers);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedUser, setSelectedUser] = useState<any>(null);
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [isDetailSheetOpen, setIsDetailSheetOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        role: '',
        password: '',
        confirmPassword: '',
    });
    const [formErrors, setFormErrors] = useState<any>({});

    // Filter users based on search query
    const filteredUsers = usersList.filter(user =>
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.role.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleAddUser = () => {
        setFormData({
            name: '',
            email: '',
            role: '',
            password: '',
            confirmPassword: '',
        });
        setFormErrors({});
        setIsAddDialogOpen(true);
    };

    const handleEditUser = (user: any) => {
        setSelectedUser(user);
        setFormData({
            name: user.name,
            email: user.email,
            role: user.role,
            password: '',
            confirmPassword: '',
        });
        setFormErrors({});
        setIsEditDialogOpen(true);
    };

    const handleDeleteUser = (user: any) => {
        setSelectedUser(user);
        setIsDeleteDialogOpen(true);
    };

    const handleViewUser = (user: any) => {
        setSelectedUser(user);
        setIsDetailSheetOpen(true);
    };

    const validateForm = () => {
        const errors: any = {};
        
        if (!formData.name.trim()) {
            errors.name = 'User Name is required';
        }
        
        if (!formData.email.trim()) {
            errors.email = 'User Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            errors.email = 'Please enter a valid email';
        }
        
        if (!formData.role) {
            errors.role = 'User Role is required';
        }
        
        if (isAddDialogOpen && !formData.password) {
            errors.password = 'Password is required';
        }
        
        if (formData.password && formData.password !== formData.confirmPassword) {
            errors.confirmPassword = 'Passwords do not match';
        }
        
        return errors;
    };

    const handleSaveUser = () => {
        const errors = validateForm();
        if (Object.keys(errors).length > 0) {
            setFormErrors(errors);
            return;
        }

        if (isAddDialogOpen) {
            const newUser = {
                id: Math.max(...usersList.map(u => u.id)) + 1,
                name: formData.name,
                email: formData.email,
                role: formData.role,
                avatar: null,
                created_at: new Date().toISOString().split('T')[0],
            };
            setUsersList([...usersList, newUser]);
            setIsAddDialogOpen(false);
        } else {
            const updatedUsers = usersList.map(user =>
                user.id === selectedUser.id
                    ? { ...user, name: formData.name, email: formData.email, role: formData.role }
                    : user
            );
            setUsersList(updatedUsers);
            setIsEditDialogOpen(false);
        }
        
        setFormData({
            name: '',
            email: '',
            role: '',
            password: '',
            confirmPassword: '',
        });
        setFormErrors({});
    };

    const confirmDeleteUser = () => {
        const updatedUsers = usersList.filter(user => user.id !== selectedUser.id);
        setUsersList(updatedUsers);
        setIsDeleteDialogOpen(false);
        setSelectedUser(null);
    };

    const EmptyState = () => (
        <div className="flex flex-col items-center justify-center py-12">
            <User className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">
                {searchQuery ? 'No users found' : 'No users yet'}
            </h3>
            <p className="text-muted-foreground text-center mb-4">
                {searchQuery 
                    ? 'Try adjusting your search criteria'
                    : 'Get started by adding your first user'
                }
            </p>
            {!searchQuery && (
                <Button onClick={handleAddUser}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add User
                </Button>
            )}
        </div>
    );

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Users" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4 md:p-6">
                {/* Header */}
                <div className="flex items-center justify-between pb-2">
                    <div>
                        <h1 className="text-2xl font-bold">Users</h1>
                        <p className="text-muted-foreground">
                            Manage your restaurant staff
                        </p>
                    </div>
                    <Button onClick={handleAddUser}>
                        <Plus className="h-4 w-4 mr-2" />
                        Add User
                    </Button>
                </div>

                {/* Search */}
                <div className="flex items-center space-x-2">
                    <div className="relative flex-1 max-w-sm">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            placeholder="Search users..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10"
                        />
                    </div>
                </div>

                {/* Users Table */}
                {filteredUsers.length > 0 ? (
                    <div className="rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>User</TableHead>
                                    <TableHead>Email</TableHead>
                                    <TableHead>Role</TableHead>
                                    <TableHead>Created</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredUsers.map((user) => (
                                    <TableRow key={user.id}>
                                        <TableCell>
                                            <div className="flex items-center space-x-3">
                                                <Avatar className="h-8 w-8">
                                                    <AvatarImage src={user.avatar || ''} />
                                                    <AvatarFallback>
                                                        {user.name.split(' ').map(n => n[0]).join('')}
                                                    </AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <div className="font-medium">{user.name}</div>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>{user.email}</TableCell>
                                        <TableCell>
                                            <Badge className={roleColors[user.role as keyof typeof roleColors]}>
                                                {user.role}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>{user.created_at}</TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex items-center justify-end space-x-2">
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => handleViewUser(user)}
                                                >
                                                    <Eye className="h-4 w-4" />
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => handleEditUser(user)}
                                                >
                                                    <Edit className="h-4 w-4" />
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => handleDeleteUser(user)}
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                ) : (
                    <EmptyState />
                )}

                {/* Add User Dialog */}
                <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                    <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                            <DialogTitle>Add New User</DialogTitle>
                            <DialogDescription>
                                Create a new user account for your restaurant staff.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">User Name *</Label>
                                <Input
                                    id="name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                    placeholder="Enter user name"
                                />
                                {formErrors.name && (
                                    <p className="text-sm text-red-500">{formErrors.name}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email">User Email *</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                    placeholder="Enter user email"
                                />
                                {formErrors.email && (
                                    <p className="text-sm text-red-500">{formErrors.email}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="role">User Role *</Label>
                                <Select value={formData.role} onValueChange={(value) => setFormData({...formData, role: value})}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select role" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Admin">Admin</SelectItem>
                                        <SelectItem value="Manager">Manager</SelectItem>
                                        <SelectItem value="Chef">Chef</SelectItem>
                                        <SelectItem value="Waiter">Waiter</SelectItem>
                                    </SelectContent>
                                </Select>
                                {formErrors.role && (
                                    <p className="text-sm text-red-500">{formErrors.role}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="password">Password</Label>
                                <Input
                                    id="password"
                                    type="password"
                                    value={formData.password}
                                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                                    placeholder="Enter password"
                                />
                                {formErrors.password && (
                                    <p className="text-sm text-red-500">{formErrors.password}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="confirmPassword">Confirm Password</Label>
                                <Input
                                    id="confirmPassword"
                                    type="password"
                                    value={formData.confirmPassword}
                                    onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                                    placeholder="Confirm password"
                                />
                                {formErrors.confirmPassword && (
                                    <p className="text-sm text-red-500">{formErrors.confirmPassword}</p>
                                )}
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                                Cancel
                            </Button>
                            <Button onClick={handleSaveUser}>
                                Save User
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>

                {/* Edit User Dialog */}
                <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                    <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                            <DialogTitle>Edit User</DialogTitle>
                            <DialogDescription>
                                Update user information.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="edit-name">User Name *</Label>
                                <Input
                                    id="edit-name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                    placeholder="Enter user name"
                                />
                                {formErrors.name && (
                                    <p className="text-sm text-red-500">{formErrors.name}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="edit-email">User Email *</Label>
                                <Input
                                    id="edit-email"
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                    placeholder="Enter user email"
                                />
                                {formErrors.email && (
                                    <p className="text-sm text-red-500">{formErrors.email}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="edit-role">User Role *</Label>
                                <Select value={formData.role} onValueChange={(value) => setFormData({...formData, role: value})}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select role" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Admin">Admin</SelectItem>
                                        <SelectItem value="Manager">Manager</SelectItem>
                                        <SelectItem value="Chef">Chef</SelectItem>
                                        <SelectItem value="Waiter">Waiter</SelectItem>
                                    </SelectContent>
                                </Select>
                                {formErrors.role && (
                                    <p className="text-sm text-red-500">{formErrors.role}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="edit-password">Password</Label>
                                <Input
                                    id="edit-password"
                                    type="password"
                                    value={formData.password}
                                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                                    placeholder="Enter new password (optional)"
                                />
                                {formErrors.password && (
                                    <p className="text-sm text-red-500">{formErrors.password}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="edit-confirmPassword">Confirm Password</Label>
                                <Input
                                    id="edit-confirmPassword"
                                    type="password"
                                    value={formData.confirmPassword}
                                    onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                                    placeholder="Confirm new password"
                                />
                                {formErrors.confirmPassword && (
                                    <p className="text-sm text-red-500">{formErrors.confirmPassword}</p>
                                )}
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                                Cancel
                            </Button>
                            <Button onClick={handleSaveUser}>
                                Update User
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>

                {/* Delete Confirmation Dialog */}
                <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
                    <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                            <DialogTitle>Delete User</DialogTitle>
                            <DialogDescription>
                                Are you sure you want to delete <strong>{selectedUser?.name}</strong>? This action cannot be undone.
                            </DialogDescription>
                        </DialogHeader>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>
                                Cancel
                            </Button>
                            <Button variant="destructive" onClick={confirmDeleteUser}>
                                Delete User
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>

                {/* User Detail Sheet */}
                <Sheet open={isDetailSheetOpen} onOpenChange={setIsDetailSheetOpen}>
                    <SheetContent className="w-[400px] sm:w-[540px]">
                        <SheetHeader className="pb-4">
                            <SheetTitle>User Details</SheetTitle>
                            <SheetDescription>
                                View and manage user information.
                            </SheetDescription>
                        </SheetHeader>
                        {selectedUser && (
                            <div className="space-y-3">
                                {/* Profile Section */}
                                <Card>
                                    <CardContent className="p-4">
                                        <div className="flex items-center space-x-3">
                                            <Avatar className="h-14 w-14">
                                                <AvatarImage src={selectedUser.avatar || ''} />
                                                <AvatarFallback className="text-base">
                                                    {selectedUser.name.split(' ').map((n: string) => n[0]).join('')}
                                                </AvatarFallback>
                                            </Avatar>
                                            <div className="flex flex-col space-y-1">
                                                <h3 className="text-lg font-semibold">{selectedUser.name}</h3>
                                                <Badge className={roleColors[selectedUser.role as keyof typeof roleColors]}>
                                                    {selectedUser.role}
                                                </Badge>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                                
                                {/* Information Grid */}
                                <Card>
                                    <CardContent className="p-4 space-y-3">
                                        <div className="grid grid-cols-1 gap-3">
                                            <div className="flex items-center space-x-3">
                                                <Mail className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                                                <span className="text-sm">{selectedUser.email}</span>
                                            </div>
                                            <div className="flex items-center space-x-3">
                                                <Calendar className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                                                <span className="text-sm">Joined {selectedUser.created_at}</span>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>

                                {/* Actions */}
                                <div className="flex space-x-2 pt-1">
                                    <Button 
                                        onClick={() => {
                                            setIsDetailSheetOpen(false);
                                            handleEditUser(selectedUser);
                                        }}
                                        className="flex-1"
                                    >
                                        <Edit className="h-4 w-4 mr-2" />
                                        Edit User
                                    </Button>
                                    <Button 
                                        variant="destructive"
                                        onClick={() => {
                                            setIsDetailSheetOpen(false);
                                            handleDeleteUser(selectedUser);
                                        }}
                                        className="flex-1"
                                    >
                                        <Trash2 className="h-4 w-4 mr-2" />
                                        Delete User
                                    </Button>
                                </div>
                            </div>
                        )}
                    </SheetContent>
                </Sheet>
            </div>
        </AppLayout>
    );
}
